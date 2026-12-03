import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  WhatsAppBusinessSolutionCreateRequestSchema,
  WhatsAppBusinessAccountPermissionTaskSchema,
  WhatsAppBusinessSolutionApplicationRoleSchema,
  AddPhoneNumbersRequestSchema,
  PhoneNumberVerificationStatusSchema,
  PhoneNumberAvailabilityStatusSchema,
  WhatsAppBusinessTypeSchema,
  PreVerifiedPhoneNumberShareRequestSchema,
  CallRequestPayloadSchema,
  CallTerminateRequestPayloadSchema,
  MarketingMessageRequestPayloadSchema,
  MessageSchema,
  CreateQrCodeRequestSchema,
  UpdateQrCodeRequestSchema,
  EncryptedMessageRequestSchema,
  OfficialBusinessAccountUpdateRequestSchema,
  VerifyCodeRequestSchema,
  PhoneNumberStatusUpdateRequestSchema,
  WhatsAppMessageDeliveryStatusSchema,
  WhatsAppBusinessPhoneNumberRegistrationRequestSchema,
  RequestCodeRequestSchema,
  CallingSettingsRequestSchema,
  UserIdentityChangeSettingsRequestSchema,
  PayloadEncryptionSettingsRequestSchema,
  StorageConfigurationSettingsRequestSchema,
  WhatsAppBusinessEncryptionUploadRequestSchema,
  WhatsAppBusinessProfileUpdateRequestSchema,
  BusinessComplianceInfoUpdateRequestSchema,
  WhatsAppBusinessSolutionAcceptRequestSchema,
  SolutionRejectRequestSchema,
  WhatsAppBusinessSolutionDeactivationRequestSchema,
  ConversationalAutomationRequestSchema,
  OBOMobilityIntentRequestSchema,
  PhoneNumberCreateRequestSchema,
  ScheduleCreateRequestSchema,
  SetOBOMobilityIntentRequestSchema,
  SetSolutionMigrationIntentRequestSchema,
  SubscriptionRequestSchema,
} from '../components'

export const versionHandler = new Hono()
  .get(
    '/:Version/:Application-ID/connected_client_businesses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Application-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Application-ID/whatsapp_business_solution',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Application-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WhatsAppBusinessSolutionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Application-ID/whatsapp_business_solutions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Application-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(WhatsAppBusinessSolutionApplicationRoleSchema),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/add_phone_numbers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddPhoneNumbersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Business-ID': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['id,name,timezone_id'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/preverified_numbers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          verification_status: Schema.optionalKey(PhoneNumberVerificationStatusSchema),
          availability_status: Schema.optionalKey(PhoneNumberAvailabilityStatusSchema),
          country_code: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/client_whatsapp_business_accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          business_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['STANDARD', 'PREMIUM', 'ENTERPRISE']))),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          find: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/onboard_partners_to_mm_lite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          solution_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]+$/))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/owned_whatsapp_business_accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(WhatsAppBusinessTypeSchema)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          before: Schema.optionalKey(Schema.String),
          last: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          find: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]+$/))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/share_preverified_numbers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PreVerifiedPhoneNumberShareRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                user: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['+16505551234'] }),
                ),
              }),
            ).annotate({ jsonSchemaExamples: [[{ user: '+16505551234' }]] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                user: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['+16505551234'] }),
                ),
              }),
            ).annotate({ jsonSchemaExamples: [[{ user: '+16505551234' }]] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/call_permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v21.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['102290129340398'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_wa_id: Schema.String.annotate({ jsonSchemaExamples: ['14085551234'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/calls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v21.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['102290129340398'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1024),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp').annotate({
            description: 'Messaging product',
          }),
          subject: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description: 'Group subject. Maximum 128 characters. Whitespace is trimmed.',
            jsonSchemaExamples: ['New Purchase Inquiry'],
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description: 'Group description. Maximum 2048 characters.',
              jsonSchemaExamples: [
                'Jim, an existing client, would like to learn about new car purchase options for current year models.',
              ],
            }),
          ),
          join_approval_mode: Schema.Literals(['approval_required', 'auto_approve'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto_approve')))
            .annotate({
              description:
                'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/marketing_messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v20.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['102290129340398'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MarketingMessageRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/media',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['@/local/path/file.ogg;type=ogg'] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(Schema.instanceOf(File)),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Z2-7]{14}$/),
              Schema.makeFilter((input) => [...input].length === 14, {
                expected: 'a string of 14 characters',
              }),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/message_qrdls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          'QR-Code-ID': Schema.String.check(
            Schema.isPattern(/^[A-Z2-7]{14}$/),
            Schema.makeFilter((input) => [...input].length === 14, {
              expected: 'a string of 14 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          'QR-Code-ID': Schema.String.check(
            Schema.isPattern(/^[A-Z2-7]{14}$/),
            Schema.makeFilter((input) => [...input].length === 14, {
              expected: 'a string of 14 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages_encrypted',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['1234567890123456'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EncryptedMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/official_business_account',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/official_business_account',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OfficialBusinessAccountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['name_status,code_verification_status'],
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PhoneNumberStatusUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/deregister',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/register',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WhatsAppBusinessPhoneNumberRegistrationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/request_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['123456789012345'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_sip_credentials: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['123456789012345'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          CallingSettingsRequestSchema,
          UserIdentityChangeSettingsRequestSchema,
          PayloadEncryptionSettingsRequestSchema,
          StorageConfigurationSettingsRequestSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/verify_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VerifyCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(WhatsAppBusinessEncryptionUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WhatsAppBusinessProfileUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_cart_enabled: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          is_catalog_visible: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BusinessComplianceInfoUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/invite_link',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ messaging_product: Schema.Literal('whatsapp') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/invite_link',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ messaging_product: Schema.Literal('whatsapp') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id/join_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/join_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          join_requests: Schema.Array(
            Schema.String.annotate({
              description: 'Join request ID',
              jsonSchemaExamples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
            }),
          ).annotate({ description: 'Array of join request IDs to approve' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/join_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          join_requests: Schema.Array(
            Schema.String.annotate({ description: 'Join request ID' }),
          ).annotate({ description: 'Array of join request IDs to reject' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/participants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          participants: Schema.Array(
            Schema.Struct({
              user: Schema.String.annotate({
                description: 'WhatsApp user phone number or WhatsApp user ID',
                jsonSchemaExamples: ['+17865347866'],
              }),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(8))
            .annotate({
              description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/participants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          participants: Schema.Array(
            Schema.Struct({
              user: Schema.String.annotate({
                description: 'WhatsApp user phone number or WhatsApp user ID',
                jsonSchemaExamples: ['+17865347866'],
              }),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(8))
            .annotate({
              description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.Literal('whatsapp'),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'The new subject for the group',
              jsonSchemaExamples: ['Watch Enthusiasts'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description: 'The new description for the group',
              jsonSchemaExamples: [
                'Join our community to discuss the latest timepieces, share watch reviews, and connect with fellow horology enthusiasts.',
              ],
            }),
          ),
          profile_picture_file: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to an image file for group profile picture',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.optionalKey(Schema.Literal('whatsapp')),
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'Image file for group profile picture (JPEG, max 5MB, square format, min 192x192)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Media-ID': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<PHONE_NUMBER_ID>'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Media-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Media-ID': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<PHONE_NUMBER_ID>'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
          'content-type': Schema.Literals([
            'application/json',
            'application/x-www-form-urlencoded',
            'multipart/form-data',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
            .annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-URL',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Media-URL': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Message-History-ID/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Message-History-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status_filter: Schema.optionalKey(WhatsAppMessageDeliveryStatusSchema),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Migration-Intent-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Migration-Intent-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID/partners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/request_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/verify_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VerifyCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID/access_token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ business_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept_deactivation_request',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)).annotate({
            jsonSchemaExamples: ['v23.0'],
          }),
          'Solution-ID': Schema.String.annotate({ jsonSchemaExamples: ['12345678901234567'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['id,name,status,status_for_pending_request'],
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WhatsAppBusinessSolutionAcceptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject_deactivation_request',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reject_deactivation_request: Schema.Boolean.annotate({
            description: 'Set to true to reject the pending deactivation request',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SolutionRejectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/send_deactivation_request',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(WhatsAppBusinessSolutionDeactivationRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:User-ID/assigned_whatsapp_business_accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'User-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Account-Number-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Account-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Account-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          business: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Account-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description:
              'User ID of the person to add to the WhatsApp Business Account.\nThis must be a valid Facebook user ID.\n',
            jsonSchemaExamples: ['2345678901234567'],
          }),
          tasks: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(WhatsAppBusinessAccountPermissionTaskSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(16),
              ),
            ),
          ).annotate({
            description:
              'Array of permission tasks to grant to the user. These tasks determine\nwhat actions the user can perform on the WhatsApp Business Account.\n',
            jsonSchemaExamples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Account-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description:
              'User ID of the person to remove from the WhatsApp Business Account.\nThis must be a valid Facebook user ID that is currently assigned to the account.\n',
            jsonSchemaExamples: ['2345678901234567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/conversational_automation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConversationalAutomationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/extendedcredits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Business-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/flows',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/flows',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["OTHER"]'] }),
          ),
          clone_flow_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<EXISTING_FLOW_ID>'] }),
          ),
          endpoint_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<FLOW_NAME>'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/migrate_flows',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_flow_names: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Optional] The names of the flows that will be copied from the source WABA. If not specified, all flows in the source WABA will be copied',
              jsonSchemaExamples: ['["appointment", "leadgen"]'],
            }),
          ),
          source_waba_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the source WABA from which the flows will be copied',
              jsonSchemaExamples: ['<SOURCE_WABA_ID>'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri,health_status,whatsapp_business_account,application',
              ],
            }),
          ),
          date_format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['U'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["OTHER"]'] }),
          ),
          endpoint_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<NEW_FLOW_NAME>'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Flow-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['FLOW_JSON'] }),
          ),
          file: Schema.optionalKey(Schema.instanceOf(File)),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['flow.json'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/deprecate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/in_progress_onbehalf_request',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:OBO-Mobility-Intent-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'OBO-Mobility-Intent-ID': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/obo_mobility_intent',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OBOMobilityIntentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/phone_numbers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          filtering: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
              'creation_time.asc',
              'creation_time.desc',
              'last_onboarded_time.asc',
              'last_onboarded_time.desc',
            ]),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/phone_numbers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PhoneNumberCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          filtering: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
              'created_time.asc',
              'created_time.desc',
              'updated_time.asc',
              'updated_time.desc',
            ]),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScheduleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_obo_mobility_intent',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetOBOMobilityIntentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_solution_migration_intent',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetSolutionMigrationIntentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/solutions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:TEMPLATE_ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, TEMPLATE_ID: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:TEMPLATE_ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, TEMPLATE_ID: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
          ),
          components: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                buttons: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Stop promotions'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['QUICK_REPLY'] }),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]],
                  }),
                ),
                example: Schema.optionalKey(
                  Schema.Struct({
                    body_text: Schema.optionalKey(
                      Schema.Array(
                        Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['Mark'] }),
                        ).annotate({ jsonSchemaExamples: [['Mark', 'FALL25']] }),
                      ).annotate({ jsonSchemaExamples: [[['Mark', 'FALL25']]] }),
                    ),
                  }),
                ),
                format: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['TEXT'] }),
                ),
                text: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Fall Sale'] }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['HEADER'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                  {
                    example: { body_text: [['Mark', 'FALL25']] },
                    text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                    type: 'BODY',
                  },
                  {
                    text: 'Not interested in any of our sales? Tap Stop Promotions',
                    type: 'FOOTER',
                  },
                  { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
                ],
              ],
            }),
          ),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en_US'] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023_april_promo'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/message_templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<TEMPLATE_NAME>'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/message_templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
          ),
          components: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                buttons: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      flow_action: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['navigate'] }),
                      ),
                      flow_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['{{Flow-ID}}'] }),
                      ),
                      navigate_screen: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['<SCREEN_ID>'] }),
                      ),
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Check out this offer!'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['FLOW'] }),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [
                      [
                        {
                          flow_action: 'navigate',
                          flow_id: '{{Flow-ID}}',
                          navigate_screen: '<SCREEN_ID>',
                          text: 'Check out this offer!',
                          type: 'FLOW',
                        },
                      ],
                    ],
                  }),
                ),
                text: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Check out this new offer'] }),
                ),
                type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['body'] })),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  { text: 'Check out this new offer', type: 'body' },
                  {
                    buttons: [
                      {
                        flow_action: 'navigate',
                        flow_id: '{{Flow-ID}}',
                        navigate_screen: '<SCREEN_ID>',
                        text: 'Check out this offer!',
                        type: 'FLOW',
                      },
                    ],
                    type: 'BUTTONS',
                  },
                ],
              ],
            }),
          ),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en_US'] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<TEMPLATE_NAME>'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/message_templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<TEMPLATE_NAME>'] }),
          ),
          hsm_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<HSM_ID>'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/activities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          activity_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'Updated name for the WhatsApp Business Account',
              jsonSchemaExamples: ['Updated Business Name'],
            }),
          ),
          timezone_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Updated timezone identifier for the WhatsApp Business Account',
              jsonSchemaExamples: ['2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-Bot-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-Bot-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Profile-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Profile-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Profile-ID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Profile-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String.check(
            Schema.isPattern(
              /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
            ),
          )
            .pipe(
              Schema.withDecodingDefaultType(
                Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
              ),
            )
            .annotate({
              jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            }),
          authorization: Schema.String.check(
            Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
          ).annotate({ jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WhatsAppBusinessProfileUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
