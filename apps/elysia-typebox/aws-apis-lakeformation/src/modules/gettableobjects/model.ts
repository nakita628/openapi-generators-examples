import { t, type UnwrapSchema } from 'elysia'

export const GettableobjectsModel = {
  GetTableObjectsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetTableObjectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetTableObjectsBody: t.Object({
    CatalogId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The catalog containing the governed table. Defaults to the caller’s account.',
      }),
    ),
    DatabaseName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The database containing the governed table.',
    }),
    TableName: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The governed table for which to retrieve objects.',
    }),
    TransactionId: t.Optional(
      t.String({
        pattern: '[\\p{L}\\p{N}\\p{P}]*',
        minLength: 1,
        maxLength: 255,
        description:
          'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
      }),
    ),
    QueryAsOfTime: t.Optional(
      t.Date({
        description:
          'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
      }),
    ),
    PartitionPredicate: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description:
          '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Specifies how many values to return in a page.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        maxLength: 4096,
        description:
          'A continuation token if this is not the first call to retrieve these objects.',
      }),
    ),
  }),
} as const

export type GettableobjectsModel = {
  [k in keyof typeof GettableobjectsModel]: UnwrapSchema<(typeof GettableobjectsModel)[k]>
}
