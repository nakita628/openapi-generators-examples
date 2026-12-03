import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AbuseTicketSchema = z
  .object({
    closed: z.boolean().default(false).meta({ description: 'Is this abuse ticket closed?' }),
    closedAt: z.string().meta({ description: 'The date the abuse ticket was closed' }),
    createdAt: z.string().meta({ description: 'The date the abuse ticket was created' }),
    domainIp: z
      .string()
      .meta({ description: 'The domain or IP the suspected abuse was reported against' }),
    reporter: z
      .string()
      .meta({ description: 'The shopper id of the person who reported the suspected abuse' }),
    source: z
      .string()
      .meta({ description: 'The single URL or IP the suspected abuse was reported against' }),
    target: z.string().meta({ description: 'The company the suspected abuse is targeting' }),
    ticketId: z.string().meta({ description: 'Abuse ticket ID' }),
    type: z
      .enum([
        'A_RECORD',
        'CHILD_ABUSE',
        'CONTENT',
        'FRAUD_WIRE',
        'IP_BLOCK',
        'MALWARE',
        'NETWORK_ABUSE',
        'PHISHING',
        'SPAM',
      ])
      .meta({ description: 'The type of abuse being reported' }),
  })
  .meta({ description: 'The associated fields returned, given a unique abuse ticket id' })

export type AbuseTicket = z.infer<typeof AbuseTicketSchema>

export const AbuseTicketCreateSchema = z.object({
  info: z
    .string()
    .meta({
      description:
        'Additional information that may assist the abuse investigator. ie: server logs or email headers/body for SPAM',
    })
    .exactOptional(),
  infoUrl: z
    .url()
    .meta({
      description:
        'Reporter URL if housing additional information that may assist the abuse investigator',
    })
    .exactOptional(),
  intentional: z
    .boolean()
    .default(false)
    .meta({ description: 'Do you believe this is intentional abuse by the domain holder?' })
    .exactOptional(),
  proxy: z
    .string()
    .meta({
      description:
        'The Proxy information required to view the abuse being reported. ie: Specific IP used, or country of IP viewing from',
    })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description:
        'The URL or IP where live abuse content is located at. ie: https://www.example.com/bad_stuff/bad.php',
    })
    .exactOptional(),
  target: z
    .string()
    .meta({ description: 'The brand/company the abuse is targeting. ie: brand name/bank name' })
    .exactOptional(),
  type: z
    .enum([
      'A_RECORD',
      'CHILD_ABUSE',
      'CONTENT',
      'FRAUD_WIRE',
      'IP_BLOCK',
      'MALWARE',
      'NETWORK_ABUSE',
      'PHISHING',
      'SPAM',
    ])
    .meta({ description: 'The type of abuse being reported.' })
    .exactOptional(),
})

export type AbuseTicketCreate = z.infer<typeof AbuseTicketCreateSchema>

export const AbuseTicketIdSchema = z
  .looseObject({ u_number: z.string().meta({ description: 'Abuse ticket ID' }).exactOptional() })
  .refine((val) => ['ticketId'].every((key) => key in val))
  .meta({ description: 'The primary key of a newly created abuse ticket' })

export type AbuseTicketId = z.infer<typeof AbuseTicketIdSchema>

export const PaginationSchema = z.object({
  first: z.string().meta({ description: 'Optional link to first list of results' }).exactOptional(),
  last: z.string().meta({ description: 'Optional link to last list of results' }).exactOptional(),
  next: z.string().meta({ description: 'Optional link to next list of results' }).exactOptional(),
  previous: z
    .string()
    .meta({ description: 'Optional link to previous list of results' })
    .exactOptional(),
  total: z.int().meta({ description: 'Number of records available' }).exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const AbuseTicketListSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  ticketIds: z
    .array(z.string())
    .meta({ description: 'A list of abuse ticket ids originated by this reporter.' }),
})

export type AbuseTicketList = z.infer<typeof AbuseTicketListSchema>

export const ErrorFieldSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  message: z
    .string()
    .meta({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
    }),
  pathRelated: z
    .string()
    .meta({
      description:
        'JSONPath referring to the field on the object referenced by `path` containing an error',
    })
    .exactOptional(),
})

export type ErrorField = z.infer<typeof ErrorFieldSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
  stack: z
    .array(z.string())
    .meta({
      description:
        'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems.',
    })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const getV1AbuseTicketsHandler = defineHandler({
  query: z.object({
    type: z
      .enum([
        'A_RECORD',
        'CHILD_ABUSE',
        'CONTENT',
        'FRAUD_WIRE',
        'IP_BLOCK',
        'MALWARE',
        'NETWORK_ABUSE',
        'PHISHING',
        'SPAM',
      ])
      .exactOptional(),
    closed: z.stringbool().default(false).exactOptional(),
    sourceDomainOrIp: z.string().exactOptional(),
    target: z.string().exactOptional(),
    createdStart: z.string().exactOptional(),
    createdEnd: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const postV1AbuseTicketsHandler = defineHandler({ json: AbuseTicketCreateSchema })

export const getV1AbuseTicketsTicketIdHandler = defineHandler({
  param: z.object({ ticketId: z.string() }),
})
