import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  InternalFailureExceptionSchema,
  BadRequestExceptionSchema,
  GetMigrationResponseSchema,
  GetMigrationsResponseSchema,
  StartMigrationResponseSchema,
  AccessDeniedExceptionSchema,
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

export const migrationsHandler = new Hono()
  .get(
    '/migrations/:migrationId',
    describeRoute({
      operationId: 'GetMigration',
      description:
        'Provides details about an ongoing or complete migration from an Amazon Lex V1 bot to an Amazon Lex V2 bot. Use this operation to view the migration alerts and warnings related to the migration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetMigrationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          migrationId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/migrations',
    describeRoute({
      operationId: 'GetMigrations',
      description: 'Gets a list of migrations between Amazon Lex V1 and Amazon Lex V2.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetMigrationsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sortByAttribute: Type.Optional(
            Type.Union([Type.Literal('V1_BOT_NAME'), Type.Literal('MIGRATION_DATE_TIME')]),
          ),
          sortByOrder: Type.Optional(
            Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')]),
          ),
          v1BotNameContains: Type.Optional(
            Type.String({ pattern: '^([A-Za-z]_?)+$', minLength: 2, maxLength: 50 }),
          ),
          migrationStatusEquals: Type.Optional(
            Type.Union([
              Type.Literal('IN_PROGRESS'),
              Type.Literal('COMPLETED'),
              Type.Literal('FAILED'),
            ]),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/migrations',
    describeRoute({
      operationId: 'StartMigration',
      description:
        '<p>Starts migrating a bot from Amazon Lex V1 to Amazon Lex V2. Migrate your bot when you want to take advantage of the new features of Amazon Lex V2.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/migrate.html">Migrating a bot</a> in the <i>Amazon Lex developer guide</i>.</p>',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartMigrationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalFailureExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          v1BotName: Type.String({
            pattern: '^([A-Za-z]_?)+$',
            minLength: 2,
            maxLength: 50,
            description:
              'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
          }),
          v1BotVersion: Type.String({
            pattern: '\\$LATEST|[0-9]+',
            minLength: 1,
            maxLength: 64,
            description:
              'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
          }),
          v2BotName: Type.String({
            pattern: '^([0-9a-zA-Z][_-]?)+$',
            minLength: 1,
            maxLength: 100,
            description:
              "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
          }),
          v2BotRole: Type.String({
            pattern: '^arn:[\\w\\-]+:iam::[\\d]{12}:role/.+$',
            minLength: 20,
            maxLength: 2048,
            description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.',
          }),
          migrationStrategy: Type.Union(
            [Type.Literal('CREATE_NEW'), Type.Literal('UPDATE_EXISTING')],
            {
              description:
                "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
