import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSchema, ThingGroupDescriptionSchema, AttributePayloadSchema } from '../components'

export const dynamicThingGroupsHandler = new Hono()
  .post(
    '/dynamic-thing-groups/:thingGroupName',
    tbValidator(
      'param',
      Type.Object({
        thingGroupName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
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
        thingGroupProperties: Type.Optional(
          Type.Object(
            {
              thingGroupDescription: Type.Optional(
                Type.Intersect([
                  ThingGroupDescriptionSchema,
                  Type.Any({ description: 'The thing group description.' }),
                ]),
              ),
              attributePayload: Type.Optional(
                Type.Intersect([
                  AttributePayloadSchema,
                  Type.Any({ description: 'The thing group attributes in JSON format.' }),
                ]),
              ),
            },
            { description: 'Thing group properties.' },
          ),
        ),
        indexName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description:
              '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          }),
        ),
        queryString: Type.String({
          minLength: 1,
          description:
            '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
        }),
        queryVersion: Type.Optional(
          Type.String({
            description:
              '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
          }),
        ),
        tags: Type.Optional(
          Type.Array(TagSchema, {
            description: 'Metadata which can be used to manage the dynamic thing group.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dynamic-thing-groups/:thingGroupName',
    tbValidator(
      'param',
      Type.Object({
        thingGroupName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expectedVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dynamic-thing-groups/:thingGroupName',
    tbValidator(
      'param',
      Type.Object({
        thingGroupName: Type.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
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
        thingGroupProperties: Type.Object(
          {
            thingGroupDescription: Type.Optional(
              Type.Intersect([
                ThingGroupDescriptionSchema,
                Type.Any({ description: 'The thing group description.' }),
              ]),
            ),
            attributePayload: Type.Optional(
              Type.Intersect([
                AttributePayloadSchema,
                Type.Any({ description: 'The thing group attributes in JSON format.' }),
              ]),
            ),
          },
          { description: 'Thing group properties.' },
        ),
        expectedVersion: Type.Optional(
          Type.Integer({
            description: 'The expected version of the dynamic thing group to update.',
          }),
        ),
        indexName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9:_-]+',
            minLength: 1,
            maxLength: 128,
            description:
              '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          }),
        ),
        queryString: Type.Optional(
          Type.String({
            minLength: 1,
            description: 'The dynamic thing group search query string to update.',
          }),
        ),
        queryVersion: Type.Optional(
          Type.String({
            description:
              '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
