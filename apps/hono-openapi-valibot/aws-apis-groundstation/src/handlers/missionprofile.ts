import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  MissionProfileIdResponseSchema,
  DataflowEdgeSchema,
  KeyAliasArnSchema,
  KeyArnSchema,
  GetMissionProfileResponseSchema,
  ListMissionProfilesResponseSchema,
} from '../components'

export const missionprofileHandler = new Hono()
  .get(
    '/missionprofile',
    describeRoute({
      operationId: 'ListMissionProfiles',
      description: 'Returns a list of mission profiles.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListMissionProfilesResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        }),
      ),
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
    '/missionprofile',
    describeRoute({
      operationId: 'CreateMissionProfile',
      description:
        '<p>Creates a mission profile.</p> <p> <code>dataflowEdges</code> is a list of lists of strings. Each lower level list of strings has two elements: a <i>from</i> ARN and a <i>to</i> ARN.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MissionProfileIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      v.object({
        contactPostPassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
            ),
          ),
        ),
        contactPrePassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
            ),
          ),
        ),
        dataflowEdges: v.pipe(
          v.pipe(v.array(DataflowEdgeSchema), v.minLength(0), v.maxLength(500)),
          v.description(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        ),
        minimumViableContactDurationSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21600)),
          v.description(
            'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Name of a mission profile.'),
        ),
        streamsKmsKey: v.optional(
          v.pipe(
            v.partial(
              v.object({
                kmsAliasArn: v.intersect([
                  KeyAliasArnSchema,
                  v.pipe(v.any(), v.description('KMS Alias Arn.')),
                ]),
                kmsKeyArn: v.intersect([
                  KeyArnSchema,
                  v.pipe(v.any(), v.description('KMS Key Arn.')),
                ]),
              }),
            ),
            v.description('AWS Key Management Service (KMS) Key.'),
          ),
        ),
        streamsKmsRole: v.optional(
          v.pipe(v.string(), v.description('Role to use for encrypting streams with KMS key.')),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Tags assigned to a mission profile.'),
          ),
        ),
        trackingConfigArn: v.pipe(
          v.string(),
          v.description('ARN of a tracking <code>Config</code>.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/missionprofile/:missionProfileId',
    describeRoute({
      operationId: 'GetMissionProfile',
      description: 'Returns a mission profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetMissionProfileResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        missionProfileId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
  .put(
    '/missionprofile/:missionProfileId',
    describeRoute({
      operationId: 'UpdateMissionProfile',
      description:
        '<p>Updates a mission profile.</p> <p>Updating a mission profile will not update the execution parameters for existing future contacts.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MissionProfileIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        missionProfileId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
    validator(
      'json',
      v.partial(
        v.object({
          contactPostPassDurationSeconds: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
            ),
          ),
          contactPrePassDurationSeconds: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
            ),
          ),
          dataflowEdges: v.pipe(
            v.pipe(v.array(DataflowEdgeSchema), v.minLength(0), v.maxLength(500)),
            v.description(
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
            ),
          ),
          minimumViableContactDurationSeconds: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21600)),
            v.description(
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
            ),
          ),
          name: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('Name of a mission profile.'),
          ),
          streamsKmsKey: v.pipe(
            v.partial(
              v.object({
                kmsAliasArn: v.intersect([
                  KeyAliasArnSchema,
                  v.pipe(v.any(), v.description('KMS Alias Arn.')),
                ]),
                kmsKeyArn: v.intersect([
                  KeyArnSchema,
                  v.pipe(v.any(), v.description('KMS Key Arn.')),
                ]),
              }),
            ),
            v.description('AWS Key Management Service (KMS) Key.'),
          ),
          streamsKmsRole: v.pipe(
            v.string(),
            v.description('Role to use for encrypting streams with KMS key.'),
          ),
          trackingConfigArn: v.pipe(
            v.string(),
            v.description('ARN of a tracking <code>Config</code>.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/missionprofile/:missionProfileId',
    describeRoute({
      operationId: 'DeleteMissionProfile',
      description: 'Deletes a mission profile.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MissionProfileIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        missionProfileId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
