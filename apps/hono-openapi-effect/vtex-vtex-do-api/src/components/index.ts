import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const AddCommentRequestSchema = Schema.Struct({ text: Schema.String })
  .annotate({ jsonSchemaExamples: [{ text: 'escreva seu comentário' }] })
  .annotate({ identifier: 'AddCommentRequest' })

export type AddCommentRequest = Schema.Schema.Type<typeof AddCommentRequestSchema>

export const AssigneeSchema = Schema.Struct({
  email: Schema.String,
  id: Schema.NullOr(Schema.String),
  name: Schema.NullOr(Schema.String),
})
  .annotate({
    jsonSchemaExamples: [{ email: 'frederico.santos@vtex.com.br', id: null, name: null }],
  })
  .annotate({ identifier: 'Assignee' })

export type Assignee = Schema.Schema.Type<typeof AssigneeSchema>

export const EditTaskRequestSchema = Schema.Struct({ status: Schema.String })
  .annotate({ jsonSchemaExamples: [{ status: 'InProgress' }] })
  .annotate({ identifier: 'EditTaskRequest' })

export type EditTaskRequest = Schema.Schema.Type<typeof EditTaskRequestSchema>

export const FollowerSchema = Schema.Struct({
  email: Schema.String,
  id: Schema.NullOr(Schema.String),
  name: Schema.NullOr(Schema.String),
})
  .annotate({ jsonSchemaExamples: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }] })
  .annotate({ identifier: 'Follower' })

export type Follower = Schema.Schema.Type<typeof FollowerSchema>

export const NewNoteRequestSchema = Schema.Struct({
  description: Schema.String,
  domain: Schema.String,
  target: Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
    url: Schema.optionalKey(Schema.String),
  }).annotate({ description: 'Target.' }),
}).annotate({ identifier: 'NewNoteRequest' })

export type NewNoteRequest = Schema.Schema.Type<typeof NewNoteRequestSchema>

export const TargetSchema = Schema.Struct({
  id: Schema.String,
  type: Schema.String,
  url: Schema.String,
})
  .annotate({
    jsonSchemaExamples: [
      {
        id: 'v964735bdev-01',
        type: 'order',
        url: 'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
      },
    ],
  })
  .annotate({ identifier: 'Target' })

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const NewTaskRequestSchema = Schema.Struct({
  assignee: AssigneeSchema,
  context: Schema.String,
  description: Schema.String,
  domain: Schema.String,
  dueDate: Schema.String,
  followers: Schema.Array(FollowerSchema).annotate({ description: '' }),
  name: Schema.String,
  parentTaskId: Schema.NullOr(Schema.String),
  priority: Schema.String,
  surrogateKey: Schema.String,
  target: Schema.Array(TargetSchema).annotate({ description: '' }),
})
  .annotate({
    jsonSchemaExamples: [
      {
        assignee: { email: 'frederico.santos@vtex.com.br', id: null, name: null },
        context: 'Marketplace',
        description: 'Ajudar na doc API para lancar no postman',
        domain: 'oms',
        dueDate: '2016-03-01',
        followers: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }],
        name: 'pricing',
        parentTaskId: null,
        priority: 'Critical',
        surrogateKey: '505224-0',
        target: [
          {
            id: '633730670642-01',
            type: 'order',
            url: 'https://recorrenciaqa.vtexcommercebeta.com.br/admin/checkout/orders/633730670642-01',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'NewTaskRequest' })

export type NewTaskRequest = Schema.Schema.Type<typeof NewTaskRequestSchema>

export const ReasonParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] })),
)

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
