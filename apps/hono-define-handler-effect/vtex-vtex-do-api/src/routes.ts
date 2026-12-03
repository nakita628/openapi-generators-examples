import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AddCommentRequestSchema = Schema.Struct({ text: Schema.String }).annotate({
  jsonSchemaExamples: [{ text: 'escreva seu comentário' }],
})

export type AddCommentRequest = Schema.Schema.Type<typeof AddCommentRequestSchema>

export const AssigneeSchema = Schema.Struct({
  email: Schema.String,
  id: Schema.NullOr(Schema.String),
  name: Schema.NullOr(Schema.String),
}).annotate({
  jsonSchemaExamples: [{ email: 'frederico.santos@vtex.com.br', id: null, name: null }],
})

export type Assignee = Schema.Schema.Type<typeof AssigneeSchema>

export const EditTaskRequestSchema = Schema.Struct({ status: Schema.String }).annotate({
  jsonSchemaExamples: [{ status: 'InProgress' }],
})

export type EditTaskRequest = Schema.Schema.Type<typeof EditTaskRequestSchema>

export const FollowerSchema = Schema.Struct({
  email: Schema.String,
  id: Schema.NullOr(Schema.String),
  name: Schema.NullOr(Schema.String),
}).annotate({ jsonSchemaExamples: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }] })

export type Follower = Schema.Schema.Type<typeof FollowerSchema>

export const NewNoteRequestSchema = Schema.Struct({
  description: Schema.String,
  domain: Schema.String,
  target: Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.String),
    url: Schema.optionalKey(Schema.String),
  }).annotate({ description: 'Target.' }),
})

export type NewNoteRequest = Schema.Schema.Type<typeof NewNoteRequestSchema>

export const TargetSchema = Schema.Struct({
  id: Schema.String,
  type: Schema.String,
  url: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      id: 'v964735bdev-01',
      type: 'order',
      url: 'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
    },
  ],
})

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
}).annotate({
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

export type NewTaskRequest = Schema.Schema.Type<typeof NewTaskRequestSchema>

export const ReasonParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['data-validation'],
})

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'target.id': Schema.String.annotate({
        description: 'ID of the order.',
        jsonSchemaExamples: ['1172452900788-01'],
      }),
      perPage: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Number of notes per page. Maximum: 30.',
            jsonSchemaExamples: [20],
          }),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Number of the page to be retrieved.',
            jsonSchemaExamples: [3],
          }),
      ),
      reason: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postNotesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.String.annotate({
        description: 'Note description. Maximum number of characters: 2000.',
        jsonSchemaExamples: ['Order ID in the marketplace is 786-09.'],
      }),
      domain: Schema.String.annotate({ description: 'Note domain.', jsonSchemaExamples: ['oms'] }),
      target: Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Target ID.',
            jsonSchemaExamples: ['v964735bdev-01'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Target type.', jsonSchemaExamples: ['order'] }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Target URL.',
            jsonSchemaExamples: [
              'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
            ],
          }),
        ),
      }).annotate({ description: 'Target.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getNotesNoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      noteId: Schema.String.annotate({
        description: "Note's ID.",
        jsonSchemaExamples: ['654321cba'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getTasksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'assignee.email': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{assigneeEmail}}'] }),
      ),
      'target.id': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{targetId}}'] }),
      ),
      context: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{context}}'] })),
      page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{page}}'] })),
      perPage: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{desired number per page}}'] }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['open'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postTasksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(NewTaskRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ taskId: Schema.String.annotate({ jsonSchemaExamples: ['123456abc'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ taskId: Schema.String.annotate({ jsonSchemaExamples: ['123456abc'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditTaskRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postTasksTaskIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ taskId: Schema.String.annotate({ jsonSchemaExamples: ['123456abc'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddCommentRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})
