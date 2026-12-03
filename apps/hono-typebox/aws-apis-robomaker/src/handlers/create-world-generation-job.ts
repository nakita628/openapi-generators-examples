import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  FloorplanCountSchema,
  InteriorCountPerFloorplanSchema,
} from '../components'

export const createWorldGenerationJobHandler = new Hono().post(
  '/createWorldGenerationJob',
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
      clientRequestToken: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9_\\-=]*',
          minLength: 1,
          maxLength: 64,
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ),
      template: Type.String({
        pattern: 'arn:.*',
        minLength: 1,
        maxLength: 1224,
        description:
          'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
      }),
      worldCount: Type.Object(
        {
          floorplanCount: Type.Optional(
            Type.Intersect([
              FloorplanCountSchema,
              Type.Any({ description: 'The number of unique floorplans.' }),
            ]),
          ),
          interiorCountPerFloorplan: Type.Optional(
            Type.Intersect([
              InteriorCountPerFloorplanSchema,
              Type.Any({ description: 'The number of unique interiors per floorplan.' }),
            ]),
          ),
        },
        {
          description:
            '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
        },
      ),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'A map that contains tag keys and tag values that are attached to the world generator job.',
        }),
      ),
      worldTags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'A map that contains tag keys and tag values that are attached to the generated worlds.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
