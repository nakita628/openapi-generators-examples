import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getTableObjectsHandler = new Hono().post(
  '/GetTableObjects',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      CatalogId: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 255,
          description:
            'The catalog containing the governed table. Defaults to the caller’s account.',
        }),
      ),
      DatabaseName: Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'The database containing the governed table.',
      }),
      TableName: Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'The governed table for which to retrieve objects.',
      }),
      TransactionId: Type.Optional(
        Type.String({
          pattern: '[\\p{L}\\p{N}\\p{P}]*',
          minLength: 1,
          maxLength: 255,
          description:
            'The transaction ID at which to read the governed table contents. If this transaction has aborted, an error is returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
        }),
      ),
      QueryAsOfTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The time as of when to read the governed table contents. If not set, the most recent transaction commit time is used. Cannot be specified along with <code>TransactionId</code>.',
        }),
      ),
      PartitionPredicate: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 2048,
          description:
            '<p>A predicate to filter the objects returned based on the partition keys defined in the governed table.</p> <ul> <li> <p>The comparison operators supported are: =, &gt;, &lt;, &gt;=, &lt;=</p> </li> <li> <p>The logical operators supported are: AND</p> </li> <li> <p>The data types supported are integer, long, date(yyyy-MM-dd), timestamp(yyyy-MM-dd HH:mm:ssXXX or yyyy-MM-dd HH:mm:ss"), string and decimal.</p> </li> </ul>',
        }),
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'Specifies how many values to return in a page.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          maxLength: 4096,
          description:
            'A continuation token if this is not the first call to retrieve these objects.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
