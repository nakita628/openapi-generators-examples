import * as v from 'valibot'

export const AbuseTicketSchema = v.pipe(
  v.pipe(
    v.object({
      closed: v.pipe(v.optional(v.boolean(), false), v.description('Is this abuse ticket closed?')),
      closedAt: v.pipe(v.string(), v.description('The date the abuse ticket was closed')),
      createdAt: v.pipe(v.string(), v.description('The date the abuse ticket was created')),
      domainIp: v.pipe(
        v.string(),
        v.description('The domain or IP the suspected abuse was reported against'),
      ),
      reporter: v.pipe(
        v.string(),
        v.description('The shopper id of the person who reported the suspected abuse'),
      ),
      source: v.pipe(
        v.string(),
        v.description('The single URL or IP the suspected abuse was reported against'),
      ),
      target: v.pipe(v.string(), v.description('The company the suspected abuse is targeting')),
      ticketId: v.pipe(v.string(), v.description('Abuse ticket ID')),
      type: v.pipe(
        v.picklist([
          'A_RECORD',
          'CHILD_ABUSE',
          'CONTENT',
          'FRAUD_WIRE',
          'IP_BLOCK',
          'MALWARE',
          'NETWORK_ABUSE',
          'PHISHING',
          'SPAM',
        ]),
        v.description('The type of abuse being reported'),
      ),
    }),
    v.description('The associated fields returned, given a unique abuse ticket id'),
  ),
  v.metadata({ ref: 'AbuseTicket' }),
)

export type AbuseTicket = v.InferOutput<typeof AbuseTicketSchema>

export const AbuseTicketCreateSchema = v.pipe(
  v.object({
    info: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Additional information that may assist the abuse investigator. ie: server logs or email headers/body for SPAM',
        ),
      ),
    ),
    infoUrl: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Reporter URL if housing additional information that may assist the abuse investigator',
        ),
      ),
    ),
    intentional: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Do you believe this is intentional abuse by the domain holder?'),
    ),
    proxy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Proxy information required to view the abuse being reported. ie: Specific IP used, or country of IP viewing from',
        ),
      ),
    ),
    source: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL or IP where live abuse content is located at. ie: https://www.example.com/bad_stuff/bad.php',
        ),
      ),
    ),
    target: v.optional(
      v.pipe(
        v.string(),
        v.description('The brand/company the abuse is targeting. ie: brand name/bank name'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.picklist([
          'A_RECORD',
          'CHILD_ABUSE',
          'CONTENT',
          'FRAUD_WIRE',
          'IP_BLOCK',
          'MALWARE',
          'NETWORK_ABUSE',
          'PHISHING',
          'SPAM',
        ]),
        v.description('The type of abuse being reported.'),
      ),
    ),
  }),
  v.metadata({ ref: 'AbuseTicketCreate' }),
)

export type AbuseTicketCreate = v.InferOutput<typeof AbuseTicketCreateSchema>

export const AbuseTicketIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({ u_number: v.optional(v.pipe(v.string(), v.description('Abuse ticket ID'))) }),
      v.check((input) => ['ticketId'].every((key) => key in input)),
    ),
    v.description('The primary key of a newly created abuse ticket'),
  ),
  v.metadata({ ref: 'AbuseTicketId' }),
)

export type AbuseTicketId = v.InferOutput<typeof AbuseTicketIdSchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      first: v.pipe(v.string(), v.description('Optional link to first list of results')),
      last: v.pipe(v.string(), v.description('Optional link to last list of results')),
      next: v.pipe(v.string(), v.description('Optional link to next list of results')),
      previous: v.pipe(v.string(), v.description('Optional link to previous list of results')),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of records available')),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const AbuseTicketListSchema = v.pipe(
  v.object({
    pagination: v.optional(PaginationSchema),
    ticketIds: v.pipe(
      v.array(v.string()),
      v.description('A list of abuse ticket ids originated by this reporter.'),
    ),
  }),
  v.metadata({ ref: 'AbuseTicketList' }),
)

export type AbuseTicketList = v.InferOutput<typeof AbuseTicketListSchema>

export const ErrorFieldSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human-readable, English description of the problem with the contents of the field',
        ),
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
      ),
    ),
    pathRelated: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSONPath referring to the field on the object referenced by `path` containing an error',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ErrorField' }),
)

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(ErrorFieldSchema),
        v.description('List of the specific fields, and the errors found with their contents'),
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    ),
    stack: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>
