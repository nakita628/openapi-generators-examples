import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  PaymentRequiredResponse,
  InstanceSettingsResponse,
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

export const betaFeaturesHandler = new Hono()
  .patch(
    '/beta_features/instance_settings',
    describeRoute({
      operationId: 'UpdateInstanceAuthConfig',
      summary: 'Update instance settings',
      description: 'Updates the settings of an instance',
      tags: ['Beta Features'],
      responses: {
        '200': InstanceSettingsResponse,
        '402': PaymentRequiredResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            restricted_to_allowlist: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
                  default: false,
                }),
                Type.Null(),
              ]),
            ),
            from_email_address: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
                }),
                Type.Null(),
              ]),
            ),
            progressive_sign_up: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
                }),
                Type.Null(),
              ]),
            ),
            test_mode: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/beta_features/domain',
    describeRoute({
      deprecated: true,
      operationId: 'UpdateProductionInstanceDomain',
      summary: 'Update production instance domain',
      description:
        "Change the domain of a production instance.\n\nChanging the domain requires updating the [DNS records](https://clerk.com/docs/deployments/overview#dns-records) accordingly, deploying new [SSL certificates](https://clerk.com/docs/deployments/overview#deploy-certificates), updating your Social Connection's redirect URLs and setting the new keys in your code.\n\nWARNING: Changing your domain will invalidate all current user sessions (i.e. users will be logged out). Also, while your application is being deployed, a small downtime is expected to occur.\n\nReturns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      tags: ['Beta Features'],
      responses: {
        '202': { description: 'Accepted' },
        '400': ClerkErrorsResponse,
        '403': ClerkErrorsResponse,
        '422': ClerkErrorsResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            home_url: Type.Optional(
              Type.String({
                description:
                  'The new home URL of the production instance e.g. https://www.example.com',
              }),
            ),
            is_secondary: Type.Optional(
              Type.Boolean({ description: 'Whether the domain is a secondary app.' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
