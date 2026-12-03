import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const actionCreateCustomDbEngineVersionHandler = new Hono()
  .get(
    '/#Action=CreateCustomDBEngineVersion',
    tbValidator(
      'query',
      Type.Object({
        Engine: Type.String({ pattern: '^[A-Za-z0-9-]{1,35}$', minLength: 1, maxLength: 35 }),
        EngineVersion: Type.String({ pattern: '^[a-z0-9_.-]{1,60}$', minLength: 1, maxLength: 60 }),
        DatabaseInstallationFilesS3BucketName: Type.Optional(
          Type.String({ pattern: '.*', minLength: 3, maxLength: 63 }),
        ),
        DatabaseInstallationFilesS3Prefix: Type.Optional(
          Type.String({ pattern: '.*', minLength: 1, maxLength: 255 }),
        ),
        ImageId: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 255 })),
        KMSKeyId: Type.Optional(
          Type.String({ pattern: '[a-zA-Z0-9_:\\-\\/]+', minLength: 1, maxLength: 2048 }),
        ),
        Description: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
        Manifest: Type.Optional(
          Type.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 51000 }),
        ),
        Tags: Type.Optional(
          Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          }),
        ),
        Action: Type.Literal('CreateCustomDBEngineVersion'),
        Version: Type.Literal('2014-10-31'),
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
    '/#Action=CreateCustomDBEngineVersion',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateCustomDBEngineVersion'),
        Version: Type.Literal('2014-10-31'),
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
