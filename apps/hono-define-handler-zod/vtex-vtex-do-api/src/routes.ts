import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddCommentRequestSchema = z
  .object({ text: z.string() })
  .meta({ examples: [{ text: 'escreva seu comentário' }] })

export type AddCommentRequest = z.infer<typeof AddCommentRequestSchema>

export const AssigneeSchema = z
  .object({ email: z.string(), id: z.string().nullable(), name: z.string().nullable() })
  .meta({ examples: [{ email: 'frederico.santos@vtex.com.br', id: null, name: null }] })

export type Assignee = z.infer<typeof AssigneeSchema>

export const EditTaskRequestSchema = z
  .object({ status: z.string() })
  .meta({ examples: [{ status: 'InProgress' }] })

export type EditTaskRequest = z.infer<typeof EditTaskRequestSchema>

export const FollowerSchema = z
  .object({ email: z.string(), id: z.string().nullable(), name: z.string().nullable() })
  .meta({ examples: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }] })

export type Follower = z.infer<typeof FollowerSchema>

export const NewNoteRequestSchema = z.object({
  description: z.string(),
  domain: z.string(),
  target: z
    .object({
      id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      url: z.string().exactOptional(),
    })
    .meta({ description: 'Target.' }),
})

export type NewNoteRequest = z.infer<typeof NewNoteRequestSchema>

export const TargetSchema = z
  .object({ id: z.string(), type: z.string(), url: z.string() })
  .meta({
    examples: [
      {
        id: 'v964735bdev-01',
        type: 'order',
        url: 'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
      },
    ],
  })

export type Target = z.infer<typeof TargetSchema>

export const NewTaskRequestSchema = z
  .object({
    assignee: AssigneeSchema,
    context: z.string(),
    description: z.string(),
    domain: z.string(),
    dueDate: z.string(),
    followers: z.array(FollowerSchema).meta({ description: '' }),
    name: z.string(),
    parentTaskId: z.string().nullable(),
    priority: z.string(),
    surrogateKey: z.string(),
    target: z.array(TargetSchema).meta({ description: '' }),
  })
  .meta({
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
  })

export type NewTaskRequest = z.infer<typeof NewTaskRequestSchema>

export const ReasonParamsSchema = z.string().meta({ examples: ['data-validation'] })

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getNotesHandler = defineHandler({
  query: z.object({
    'target.id': z
      .string()
      .meta({ description: 'ID of the order.', examples: ['1172452900788-01'] }),
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of notes per page. Maximum: 30.', examples: [20] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Number of the page to be retrieved.', examples: [3] })
      .exactOptional(),
    reason: z
      .string()
      .meta({ examples: ['data-validation'] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.any(),
})

export const postNotesHandler = defineHandler({
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.object({
    description: z
      .string()
      .meta({
        description: 'Note description. Maximum number of characters: 2000.',
        examples: ['Order ID in the marketplace is 786-09.'],
      }),
    domain: z.string().meta({ description: 'Note domain.', examples: ['oms'] }),
    target: z
      .object({
        id: z
          .string()
          .meta({ description: 'Target ID.', examples: ['v964735bdev-01'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Target type.', examples: ['order'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'Target URL.',
            examples: [
              'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'Target.' }),
  }),
  response: z.any(),
})

export const getNotesNoteIdHandler = defineHandler({
  param: z.object({
    noteId: z.string().meta({ description: "Note's ID.", examples: ['654321cba'] }),
  }),
  query: z.object({
    reason: z
      .string()
      .meta({ examples: ['data-validation'] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.any(),
})

export const getTasksHandler = defineHandler({
  query: z.object({
    'assignee.email': z
      .string()
      .meta({ examples: ['{{assigneeEmail}}'] })
      .exactOptional(),
    'target.id': z
      .string()
      .meta({ examples: ['{{targetId}}'] })
      .exactOptional(),
    context: z
      .string()
      .meta({ examples: ['{{context}}'] })
      .exactOptional(),
    page: z
      .string()
      .meta({ examples: ['{{page}}'] })
      .exactOptional(),
    perPage: z
      .string()
      .meta({ examples: ['{{desired number per page}}'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['open'] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.any(),
})

export const postTasksHandler = defineHandler({
  header: z.object({
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: NewTaskRequestSchema,
  response: z.any(),
})

export const getTasksTaskIdHandler = defineHandler({
  param: z.object({ taskId: z.string().meta({ examples: ['123456abc'] }) }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  response: z.any(),
})

export const putTasksTaskIdHandler = defineHandler({
  param: z.object({ taskId: z.string().meta({ examples: ['123456abc'] }) }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: EditTaskRequestSchema,
  response: z.any(),
})

export const postTasksTaskIdCommentsHandler = defineHandler({
  param: z.object({ taskId: z.string().meta({ examples: ['123456abc'] }) }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: AddCommentRequestSchema,
  response: z.any(),
})
