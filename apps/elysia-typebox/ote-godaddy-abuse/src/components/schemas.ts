import { t } from 'elysia'

export const AbuseTicketSchema = t.Object(
  {
    closed: t.Boolean({ description: 'Is this abuse ticket closed?', default: false }),
    closedAt: t.String({ description: 'The date the abuse ticket was closed' }),
    createdAt: t.String({ description: 'The date the abuse ticket was created' }),
    domainIp: t.String({
      description: 'The domain or IP the suspected abuse was reported against',
    }),
    reporter: t.String({
      description: 'The shopper id of the person who reported the suspected abuse',
    }),
    source: t.String({
      description: 'The single URL or IP the suspected abuse was reported against',
    }),
    target: t.String({ description: 'The company the suspected abuse is targeting' }),
    ticketId: t.String({ description: 'Abuse ticket ID' }),
    type: t.UnionEnum(
      [
        'A_RECORD',
        'CHILD_ABUSE',
        'CONTENT',
        'FRAUD_WIRE',
        'IP_BLOCK',
        'MALWARE',
        'NETWORK_ABUSE',
        'PHISHING',
        'SPAM',
      ],
      { description: 'The type of abuse being reported', default: undefined },
    ),
  },
  { description: 'The associated fields returned, given a unique abuse ticket id' },
)

export const AbuseTicketCreateSchema = t.Object({
  info: t.Optional(
    t.String({
      description:
        'Additional information that may assist the abuse investigator. ie: server logs or email headers/body for SPAM',
    }),
  ),
  infoUrl: t.Optional(
    t.String({
      format: 'url',
      description:
        'Reporter URL if housing additional information that may assist the abuse investigator',
    }),
  ),
  intentional: t.Optional(
    t.Boolean({
      description: 'Do you believe this is intentional abuse by the domain holder?',
      default: false,
    }),
  ),
  proxy: t.Optional(
    t.String({
      description:
        'The Proxy information required to view the abuse being reported. ie: Specific IP used, or country of IP viewing from',
    }),
  ),
  source: t.Optional(
    t.String({
      description:
        'The URL or IP where live abuse content is located at. ie: https://www.example.com/bad_stuff/bad.php',
    }),
  ),
  target: t.Optional(
    t.String({ description: 'The brand/company the abuse is targeting. ie: brand name/bank name' }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
        'A_RECORD',
        'CHILD_ABUSE',
        'CONTENT',
        'FRAUD_WIRE',
        'IP_BLOCK',
        'MALWARE',
        'NETWORK_ABUSE',
        'PHISHING',
        'SPAM',
      ],
      { description: 'The type of abuse being reported.', default: undefined },
    ),
  ),
})

export const AbuseTicketIdSchema = t.Object(
  { u_number: t.Optional(t.String({ description: 'Abuse ticket ID' })) },
  { description: 'The primary key of a newly created abuse ticket' },
)

export const PaginationSchema = t.Object({
  first: t.Optional(t.String({ description: 'Optional link to first list of results' })),
  last: t.Optional(t.String({ description: 'Optional link to last list of results' })),
  next: t.Optional(t.String({ description: 'Optional link to next list of results' })),
  previous: t.Optional(t.String({ description: 'Optional link to previous list of results' })),
  total: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of records available' }),
  ),
})

export const AbuseTicketListSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  ticketIds: t.Array(t.String(), {
    description: 'A list of abuse ticket ids originated by this reporter.',
  }),
})

export const ErrorFieldSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: t.Optional(
    t.String({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: t.String({
    description:
      '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
  }),
  pathRelated: t.Optional(
    t.String({
      description:
        'JSONPath referring to the field on the object referenced by `path` containing an error',
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  stack: t.Optional(
    t.Array(t.String(), {
      description:
        'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems.',
    }),
  ),
})
