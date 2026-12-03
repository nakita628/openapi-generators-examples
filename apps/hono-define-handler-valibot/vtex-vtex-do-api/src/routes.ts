import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddCommentRequestSchema = v.pipe(
  v.object({ text: v.string() }),
  v.metadata({ examples: [{ text: 'escreva seu comentário' }] }),
)

export type AddCommentRequest = v.InferOutput<typeof AddCommentRequestSchema>

export const AssigneeSchema = v.pipe(
  v.object({ email: v.string(), id: v.nullable(v.string()), name: v.nullable(v.string()) }),
  v.metadata({ examples: [{ email: 'frederico.santos@vtex.com.br', id: null, name: null }] }),
)

export type Assignee = v.InferOutput<typeof AssigneeSchema>

export const EditTaskRequestSchema = v.pipe(
  v.object({ status: v.string() }),
  v.metadata({ examples: [{ status: 'InProgress' }] }),
)

export type EditTaskRequest = v.InferOutput<typeof EditTaskRequestSchema>

export const FollowerSchema = v.pipe(
  v.object({ email: v.string(), id: v.nullable(v.string()), name: v.nullable(v.string()) }),
  v.metadata({ examples: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }] }),
)

export type Follower = v.InferOutput<typeof FollowerSchema>

export const NewNoteRequestSchema = v.object({
  description: v.string(),
  domain: v.string(),
  target: v.pipe(
    v.partial(v.object({ id: v.string(), type: v.string(), url: v.string() })),
    v.description('Target.'),
  ),
})

export type NewNoteRequest = v.InferOutput<typeof NewNoteRequestSchema>

export const TargetSchema = v.pipe(
  v.object({ id: v.string(), type: v.string(), url: v.string() }),
  v.metadata({
    examples: [
      {
        id: 'v964735bdev-01',
        type: 'order',
        url: 'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
      },
    ],
  }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const NewTaskRequestSchema = v.pipe(
  v.object({
    assignee: AssigneeSchema,
    context: v.string(),
    description: v.string(),
    domain: v.string(),
    dueDate: v.string(),
    followers: v.pipe(v.array(FollowerSchema), v.description('')),
    name: v.string(),
    parentTaskId: v.nullable(v.string()),
    priority: v.string(),
    surrogateKey: v.string(),
    target: v.pipe(v.array(TargetSchema), v.description('')),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type NewTaskRequest = v.InferOutput<typeof NewTaskRequestSchema>

export const ReasonParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getNotesHandler = defineHandler({
  query: v.object({
    'target.id': v.pipe(
      v.string(),
      v.description('ID of the order.'),
      v.metadata({ examples: ['1172452900788-01'] }),
    ),
    perPage: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of notes per page. Maximum: 30.'),
        v.metadata({ examples: [20] }),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Number of the page to be retrieved.'),
        v.metadata({ examples: [3] }),
      ),
    ),
    reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))),
  }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.any(),
})

export const postNotesHandler = defineHandler({
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.object({
    description: v.pipe(
      v.string(),
      v.description('Note description. Maximum number of characters: 2000.'),
      v.metadata({ examples: ['Order ID in the marketplace is 786-09.'] }),
    ),
    domain: v.pipe(v.string(), v.description('Note domain.'), v.metadata({ examples: ['oms'] })),
    target: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Target ID.'),
            v.metadata({ examples: ['v964735bdev-01'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('Target type.'),
            v.metadata({ examples: ['order'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description('Target URL.'),
            v.metadata({
              examples: [
                'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
              ],
            }),
          ),
        }),
      ),
      v.description('Target.'),
    ),
  }),
  response: v.any(),
})

export const getNotesNoteIdHandler = defineHandler({
  param: v.object({
    noteId: v.pipe(
      v.string(),
      v.description("Note's ID."),
      v.metadata({ examples: ['654321cba'] }),
    ),
  }),
  query: v.partial(
    v.object({ reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })) }),
  ),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.any(),
})

export const getTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      'assignee.email': v.pipe(v.string(), v.metadata({ examples: ['{{assigneeEmail}}'] })),
      'target.id': v.pipe(v.string(), v.metadata({ examples: ['{{targetId}}'] })),
      context: v.pipe(v.string(), v.metadata({ examples: ['{{context}}'] })),
      page: v.pipe(v.string(), v.metadata({ examples: ['{{page}}'] })),
      perPage: v.pipe(v.string(), v.metadata({ examples: ['{{desired number per page}}'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['open'] })),
    }),
  ),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.any(),
})

export const postTasksHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: NewTaskRequestSchema,
  response: v.any(),
})

export const getTasksTaskIdHandler = defineHandler({
  param: v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: v.any(),
})

export const putTasksTaskIdHandler = defineHandler({
  param: v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: EditTaskRequestSchema,
  response: v.any(),
})

export const postTasksTaskIdCommentsHandler = defineHandler({
  param: v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: ['123456abc'] })) }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: AddCommentRequestSchema,
  response: v.any(),
})
