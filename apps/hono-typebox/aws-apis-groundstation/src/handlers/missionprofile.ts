import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, DataflowEdgeSchema, KeyAliasArnSchema, KeyArnSchema } from '../components'

export const missionprofileHandler = new Hono()
  .get(
    '/missionprofile',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '^[A-Za-z0-9-/+_.=]+$', minLength: 3, maxLength: 1000 }),
        ),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/missionprofile',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        contactPostPassDurationSeconds: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 21600,
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          }),
        ),
        contactPrePassDurationSeconds: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 21600,
            description:
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          }),
        ),
        dataflowEdges: Type.Array(DataflowEdgeSchema, {
          minItems: 0,
          maxItems: 500,
          description:
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
        }),
        minimumViableContactDurationSeconds: Type.Integer({
          minimum: 1,
          maximum: 21600,
          description:
            'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
        }),
        name: Type.String({
          pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
          minLength: 1,
          maxLength: 256,
          description: 'Name of a mission profile.',
        }),
        streamsKmsKey: Type.Optional(
          Type.Object(
            {
              kmsAliasArn: Type.Optional(
                Type.Intersect([KeyAliasArnSchema, Type.Any({ description: 'KMS Alias Arn.' })]),
              ),
              kmsKeyArn: Type.Optional(
                Type.Intersect([KeyArnSchema, Type.Any({ description: 'KMS Key Arn.' })]),
              ),
            },
            { description: 'AWS Key Management Service (KMS) Key.' },
          ),
        ),
        streamsKmsRole: Type.Optional(
          Type.String({ description: 'Role to use for encrypting streams with KMS key.' }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Tags assigned to a mission profile.',
          }),
        ),
        trackingConfigArn: Type.String({ description: 'ARN of a tracking <code>Config</code>.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/missionprofile/:missionProfileId',
    tbValidator(
      'param',
      Type.Object({
        missionProfileId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/missionprofile/:missionProfileId',
    tbValidator(
      'param',
      Type.Object({
        missionProfileId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        contactPostPassDurationSeconds: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 21600,
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          }),
        ),
        contactPrePassDurationSeconds: Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 21600,
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          }),
        ),
        dataflowEdges: Type.Optional(
          Type.Array(DataflowEdgeSchema, {
            minItems: 0,
            maxItems: 500,
            description:
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          }),
        ),
        minimumViableContactDurationSeconds: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 21600,
            description:
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          }),
        ),
        name: Type.Optional(
          Type.String({
            pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
            minLength: 1,
            maxLength: 256,
            description: 'Name of a mission profile.',
          }),
        ),
        streamsKmsKey: Type.Optional(
          Type.Object(
            {
              kmsAliasArn: Type.Optional(
                Type.Intersect([KeyAliasArnSchema, Type.Any({ description: 'KMS Alias Arn.' })]),
              ),
              kmsKeyArn: Type.Optional(
                Type.Intersect([KeyArnSchema, Type.Any({ description: 'KMS Key Arn.' })]),
              ),
            },
            { description: 'AWS Key Management Service (KMS) Key.' },
          ),
        ),
        streamsKmsRole: Type.Optional(
          Type.String({ description: 'Role to use for encrypting streams with KMS key.' }),
        ),
        trackingConfigArn: Type.Optional(
          Type.String({ description: 'ARN of a tracking <code>Config</code>.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/missionprofile/:missionProfileId',
    tbValidator(
      'param',
      Type.Object({
        missionProfileId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
