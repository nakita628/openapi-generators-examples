import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TagSchema,
  KMSKeyNotAccessibleFaultSchema,
  DBEngineVersionSchema,
  CustomDBEngineVersionAlreadyExistsFaultSchema,
  CustomDBEngineVersionQuotaExceededFaultSchema,
  Ec2ImagePropertiesNotSupportedFaultSchema,
  CreateCustomDBEngineVersionFaultSchema,
} from '../components'

export const actionCreateCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=CreateCustomDBEngineVersion',
    describeRoute({
      operationId: 'GET_CreateCustomDBEngineVersion',
      description: 'Creates a custom DB engine version (CEV).',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DBEngineVersionSchema)) },
          },
        },
        '480': {
          description: 'CustomDBEngineVersionAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomDBEngineVersionAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'CustomDBEngineVersionQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomDBEngineVersionQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'Ec2ImagePropertiesNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Ec2ImagePropertiesNotSupportedFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
            },
          },
        },
        '484': {
          description: 'CreateCustomDBEngineVersionFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCustomDBEngineVersionFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Engine: Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9-]{1,35}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 35, {
              expected: 'a string of at most 35 characters',
            }),
          ),
          EngineVersion: Schema.String.check(
            Schema.isPattern(/^[a-z0-9_.-]{1,60}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 60, {
              expected: 'a string of at most 60 characters',
            }),
          ),
          DatabaseInstallationFilesS3BucketName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          DatabaseInstallationFilesS3Prefix: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          ImageId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          KMSKeyId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_:\-\/]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          Manifest: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 51000, {
                expected: 'a string of at most 51000 characters',
              }),
            ),
          ),
          Tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  (() => {
                    const M0 = TagSchema
                    const M1 = Schema.Unknown
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            ).annotate({
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          Action: Schema.Literal('CreateCustomDBEngineVersion'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateCustomDBEngineVersion',
    describeRoute({
      operationId: 'POST_CreateCustomDBEngineVersion',
      description: 'Creates a custom DB engine version (CEV).',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DBEngineVersionSchema)) },
          },
        },
        '480': {
          description: 'CustomDBEngineVersionAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomDBEngineVersionAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'CustomDBEngineVersionQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomDBEngineVersionQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'Ec2ImagePropertiesNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Ec2ImagePropertiesNotSupportedFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'KMSKeyNotAccessibleFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
            },
          },
        },
        '484': {
          description: 'CreateCustomDBEngineVersionFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateCustomDBEngineVersionFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateCustomDBEngineVersion'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
