import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatecustomdbengineversionModel = {
  GET_CreateCustomDBEngineVersionQuery: t.Object({
    Engine: t.String({ pattern: '^[A-Za-z0-9-]{1,35}$', minLength: 1, maxLength: 35 }),
    EngineVersion: t.String({ pattern: '^[a-z0-9_.-]{1,60}$', minLength: 1, maxLength: 60 }),
    DatabaseInstallationFilesS3BucketName: t.Optional(
      t.String({ pattern: '.*', minLength: 3, maxLength: 63 }),
    ),
    DatabaseInstallationFilesS3Prefix: t.Optional(
      t.String({ pattern: '.*', minLength: 1, maxLength: 255 }),
    ),
    ImageId: t.Optional(t.String({ pattern: '.*', minLength: 1, maxLength: 255 })),
    KMSKeyId: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9_:\\-\\/]+', minLength: 1, maxLength: 2048 }),
    ),
    Description: t.Optional(t.String({ pattern: '.*', minLength: 1, maxLength: 1000 })),
    Manifest: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 51000 })),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    Action: t.Literal('CreateCustomDBEngineVersion'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateCustomDBEngineVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCustomDBEngineVersionQuery: t.Object({
    Action: t.Literal('CreateCustomDBEngineVersion'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateCustomDBEngineVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecustomdbengineversionModel = {
  [k in keyof typeof ActionCreatecustomdbengineversionModel]: UnwrapSchema<
    (typeof ActionCreatecustomdbengineversionModel)[k]
  >
}
