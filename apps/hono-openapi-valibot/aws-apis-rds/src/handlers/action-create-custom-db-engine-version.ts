import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Engine: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]{1,35}$/),
          v.minCodePoints(1),
          v.maxCodePoints(35),
        ),
        EngineVersion: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9_.-]{1,60}$/),
          v.minCodePoints(1),
          v.maxCodePoints(60),
        ),
        DatabaseInstallationFilesS3BucketName: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(3), v.maxCodePoints(63)),
        ),
        DatabaseInstallationFilesS3Prefix: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        ImageId: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        KMSKeyId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9_:\-\/]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        Description: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        Manifest: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(51000)),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.intersect([TagSchema, v.any()])),
            ),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        Action: v.literal('CreateCustomDBEngineVersion'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
      v.object({
        Action: v.literal('CreateCustomDBEngineVersion'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
