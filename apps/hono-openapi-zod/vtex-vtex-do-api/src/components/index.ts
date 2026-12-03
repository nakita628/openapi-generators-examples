import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AddCommentRequestSchema = z
  .object({ text: z.string() })
  .meta({ examples: [{ text: 'escreva seu comentário' }] })
  .meta({ ref: 'AddCommentRequest' })

export type AddCommentRequest = z.infer<typeof AddCommentRequestSchema>

export const AssigneeSchema = z
  .object({ email: z.string(), id: z.string().nullable(), name: z.string().nullable() })
  .meta({ examples: [{ email: 'frederico.santos@vtex.com.br', id: null, name: null }] })
  .meta({ ref: 'Assignee' })

export type Assignee = z.infer<typeof AssigneeSchema>

export const EditTaskRequestSchema = z
  .object({ status: z.string() })
  .meta({ examples: [{ status: 'InProgress' }] })
  .meta({ ref: 'EditTaskRequest' })

export type EditTaskRequest = z.infer<typeof EditTaskRequestSchema>

export const FollowerSchema = z
  .object({ email: z.string(), id: z.string().nullable(), name: z.string().nullable() })
  .meta({ examples: [{ email: 'alan.dantas@vtex.com.br', id: null, name: null }] })
  .meta({ ref: 'Follower' })

export type Follower = z.infer<typeof FollowerSchema>

export const NewNoteRequestSchema = z
  .object({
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
  .meta({ ref: 'NewNoteRequest' })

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
  .meta({ ref: 'Target' })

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
  .meta({ ref: 'NewTaskRequest' })

export type NewTaskRequest = z.infer<typeof NewTaskRequestSchema>

export const ReasonParamsSchema = resolver(z.string().meta({ examples: ['data-validation'] }))

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
