import { t, type UnwrapSchema } from 'elysia'

export const HumanLoopsFlowdefinitionarnModel = {
  ListHumanLoopsQuery: t.Object({
    CreationTimeAfter: t.Optional(t.Date()),
    CreationTimeBefore: t.Optional(t.Date()),
    FlowDefinitionArn: t.String({
      pattern: 'arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:flow-definition/.*',
      maxLength: 1024,
    }),
    SortOrder: t.Optional(t.UnionEnum(['Ascending', 'Descending'], { default: undefined })),
    NextToken: t.Optional(t.String({ pattern: '.*', maxLength: 8192 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListHumanLoopsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type HumanLoopsFlowdefinitionarnModel = {
  [k in keyof typeof HumanLoopsFlowdefinitionarnModel]: UnwrapSchema<
    (typeof HumanLoopsFlowdefinitionarnModel)[k]
  >
}
