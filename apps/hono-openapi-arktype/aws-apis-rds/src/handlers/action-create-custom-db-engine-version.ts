import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/xml': { schema: resolver(DBEngineVersionSchema) } },
        },
        '480': {
          description: 'CustomDBEngineVersionAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(CustomDBEngineVersionAlreadyExistsFaultSchema) },
          },
        },
        '481': {
          description: 'CustomDBEngineVersionQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(CustomDBEngineVersionQuotaExceededFaultSchema) },
          },
        },
        '482': {
          description: 'Ec2ImagePropertiesNotSupportedFault',
          content: { 'text/xml': { schema: resolver(Ec2ImagePropertiesNotSupportedFaultSchema) } },
        },
        '483': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '484': {
          description: 'CreateCustomDBEngineVersionFault',
          content: { 'text/xml': { schema: resolver(CreateCustomDBEngineVersionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        Engine: type('string')
          .and(/^[A-Za-z0-9-]{1,35}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters')),
        EngineVersion: type('string')
          .and(/^[a-z0-9_.-]{1,60}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
        'DatabaseInstallationFilesS3BucketName?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'DatabaseInstallationFilesS3Prefix?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'ImageId?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'KMSKeyId?': type('string')
          .and(/[a-zA-Z0-9_:\-\/]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'Description?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'Manifest?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 51000 || ctx.mustBe('at most 51000 characters'),
          ),
        'Tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TagSchema).and('unknown')).array(),
          )
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CreateCustomDBEngineVersion'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
          content: { 'text/xml': { schema: resolver(DBEngineVersionSchema) } },
        },
        '480': {
          description: 'CustomDBEngineVersionAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(CustomDBEngineVersionAlreadyExistsFaultSchema) },
          },
        },
        '481': {
          description: 'CustomDBEngineVersionQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(CustomDBEngineVersionQuotaExceededFaultSchema) },
          },
        },
        '482': {
          description: 'Ec2ImagePropertiesNotSupportedFault',
          content: { 'text/xml': { schema: resolver(Ec2ImagePropertiesNotSupportedFaultSchema) } },
        },
        '483': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '484': {
          description: 'CreateCustomDBEngineVersionFault',
          content: { 'text/xml': { schema: resolver(CreateCustomDBEngineVersionFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateCustomDBEngineVersion'", Version: "'2014-10-31'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
