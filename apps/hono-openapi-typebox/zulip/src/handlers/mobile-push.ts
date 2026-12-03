import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JsonSuccessSchema,
  CodedErrorSchema,
  InvalidPushDeviceTokenErrorSchema,
  InvalidRemotePushDeviceTokenErrorSchema,
  NoActivePushDeviceErrorSchema,
  FailedToConnectBouncerErrorSchema,
  InternalBouncerServerErrorSchema,
  PushNotificationAdminActionRequiredErrorSchema,
  SimpleSuccessResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const mobilePushHandler = new Hono()
  .post(
    '/mobile_push/test_notification',
    describeRoute({
      deprecated: true,
      operationId: 'test-notify',
      summary: 'Send a test notification to mobile device(s)',
      tags: ['mobile'],
      description:
        "Trigger sending a test push notification to the user's\nselected mobile device or all of their mobile devices.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 420).\nClients connecting to newer servers and with E2EE push\nnotifications support should use the\n[Send an E2EE test notification to mobile device(s)](/api/e2ee-test-notify)\nendpoint, as this endpoint will be removed in a future release.\n\nStarting with Zulip 8.0 (feature level 234), test\nnotifications sent via this endpoint use `test` rather than\n`test-by-device-token` in the `event` field. Also, as of this\nfeature level, all mobile push notifications now include a\n`realm_name` field.\n\nNew in Zulip 8.0 (feature level 217).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JsonSuccessSchema)) },
          },
        },
        '400': {
          description: 'Bad request.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    InvalidPushDeviceTokenErrorSchema,
                    InvalidRemotePushDeviceTokenErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          token: Type.Optional(
            Type.String({
              description:
                "The push token for the device to which to send the test notification.\n\nIf this parameter is not submitted, the test notification will be sent\nto all of the user's devices registered on the server.\n\nA mobile client should pass this parameter, to avoid triggering a test\nnotification for other clients.\n",
              examples: ['111222'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mobile_push/e2ee/test_notification',
    describeRoute({
      operationId: 'e2ee-test-notify',
      summary: 'Send an E2EE test notification to mobile device(s)',
      tags: ['mobile'],
      description:
        "Trigger sending an end-to-end encrypted (E2EE) test push notification\nto the user's selected mobile device or all of their mobile devices.\n\n**Changes**: New in Zulip 11.0 (feature level 420).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JsonSuccessSchema)) },
          },
        },
        '400': {
          description: 'Bad request.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([NoActivePushDeviceErrorSchema]))),
            },
          },
        },
        '403': {
          description: 'Forbidden.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([PushNotificationAdminActionRequiredErrorSchema])),
              ),
            },
          },
        },
        '502': {
          description: 'Bad gateway.\n',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([FailedToConnectBouncerErrorSchema, InternalBouncerServerErrorSchema]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          device_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mobile_push/register',
    describeRoute({
      operationId: 'register-push-device',
      summary: 'Register E2EE push device',
      tags: ['mobile'],
      description:
        "Register a device to receive end-to-end encrypted mobile push notifications,\nor update such a registration.\n\nTo perform an initial registration, clients must provide both the\npush key fields (`push_key` and `push_key_id`) and the token fields\n(`token_kind`, `token_id`, `bouncer_public_key`, and `encrypted_push_registration`).\n\nOnce registered, clients should use this endpoint to rotate `push_key` or\nFCM/APNs provided token:\n\n- **Rotate push key**: Provide only the push key fields.\n- **Rotate token**: Provide only the token fields.\n\nOn a successful registration, the server automatically removes\nany legacy push device registration with a matching token for\nthe user. For self-hosted servers, if removing the legacy\nregistration from the push notification bouncer fails (e.g.,\ndue to a network error), legacy notifications to that token\nwill continue until all of the user's legacy registrations\nhave been removed from the local server, at which point the\nserver will stop sending legacy notification requests to the\nbouncer entirely.\n\n**Changes**: In Zulip 12.0 (feature level 483),\nthe server began automatically removing legacy registrations\nwith a matching token on successful E2EE registration.\n\nIn Zulip 12.0 (feature level 468), the endpoint was significantly\nredesigned to support rotation of `push_key` and token provided by FCM/APNs.\n\nNew in Zulip 11.0 (feature level 406).\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'Error when the server is not configured to use push notification service:\n',
                      examples: [
                        {
                          result: 'error',
                          msg: 'Server is not configured to use push notification service.',
                          code: 'PUSH_SERVICE_NOT_CONFIGURED',
                        },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          device_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          push_key_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          push_key: Type.Optional(
            Type.String({
              description:
                "Key that the client would like the server to use to encrypt notifications,\nencoded with Base64.\n\nThe key is a byte sequence beginning with a single byte that encodes which\ncryptosystem to use, followed by the key to use for that cryptosystem.\nThis byte sequence is encoded using standard Base64 encoding as defined in RFC 4648.\n\nThe client should avoid sharing the key anywhere else: in particular it should\ngenerate a fresh key for each server, and to the extent possible keep the key\nout of any backups of the client's data.\n\nSupported cryptosystems are:\n\n- `0x31`: LibSodium's [SecretBox][libsodium-secretbox] symmetric key encryption\n  system. Keys are 32 bytes, which the server will use with libsodium's\n  `crypto_secretbox_easy`. See the [NaCl documentation][nacl-secretbox], which\n  details how this system uses `XSalsa20` and `Poly1305` to provide authenticated\n  encryption.\n\n[libsodium-secretbox]: https://libsodium.gitbook.io/doc/secret-key_cryptography/secretbox\n[nacl-secretbox]: https://nacl.cr.yp.to/secretbox.html\n\n**Changes**: New in Zulip 12.0 (feature level 432). This replaced the\n`push_public_key` parameter which had a prototype asymmetric cryptosystem, and\ndid not have a natural way to support multiple cryptosystems.\n",
              examples: ['MTaUDJDMWypQ1WufZ1NRTHSSvgYtXh1qVNSjN3aBiEFt'],
            }),
          ),
          token_kind: Type.Optional(
            Type.Union([Type.Literal('fcm'), Type.Literal('apns')], {
              description: 'Whether the token was generated by FCM or APNs.\n',
              examples: ['fcm'],
            }),
          ),
          token_id: Type.Optional(
            Type.String({
              description:
                'Identifier for the FCM/APNs provided token to the device,\nproduced by taking the first 8 bytes of the SHA-256 hash of\nthe token, then encoding those bytes using standard Base64 encoding\nas defined in RFC 4648.\n',
              examples: ['hGsEWGmyyfI='],
            }),
          ),
          bouncer_public_key: Type.Optional(
            Type.String({
              description:
                "Which of the bouncer's public keys the client used to encrypt the\n`PushRegistration` dictionary.\n\nWhen the bouncer rotates the key, a new asymmetric key pair is created,\nand the new public key is baked into a new client release. Because\nthe bouncer routinely rotates key, this field clarifies which\npublic key the client is using.\n\nThe public key is encoded using standard Base64 encoding as defined\nin RFC 4648.\n",
              examples: ['bouncer-public-key'],
            }),
          ),
          encrypted_push_registration: Type.Optional(
            Type.String({
              description:
                'Ciphertext generated by encrypting a `PushRegistration` dictionary\nusing the `bouncer_public_key`, encoded using a RFC 4648 standard\nbase64 encoder.\n\nThe `PushRegistration` dictionary contains the fields `token`,\n`token_kind`, `timestamp`, and (for iOS devices) `ios_app_id`.\nThe dictionary is JSON-encoded before encryption.\n',
              examples: ['encrypted-push-registration-data'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
