import { t, type UnwrapSchema } from 'elysia'
import {
  FloorplanCountSchema,
  InteriorCountPerFloorplanSchema,
  TagValueSchema,
} from '../../components/schemas'

export const CreateworldgenerationjobModel = {
  CreateWorldGenerationJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWorldGenerationJobBody: t.Object({
    clientRequestToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_\\-=]*',
        minLength: 1,
        maxLength: 64,
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    template: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description:
        'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
    }),
    worldCount: t.Object(
      {
        floorplanCount: t.Optional(t.Intersect([FloorplanCountSchema, t.Unknown()])),
        interiorCountPerFloorplan: t.Optional(
          t.Intersect([InteriorCountPerFloorplanSchema, t.Unknown()]),
        ),
      },
      {
        description:
          '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
      },
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'A map that contains tag keys and tag values that are attached to the world generator job.',
      }),
    ),
    worldTags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          'A map that contains tag keys and tag values that are attached to the generated worlds.',
      }),
    ),
  }),
} as const

export type CreateworldgenerationjobModel = {
  [k in keyof typeof CreateworldgenerationjobModel]: UnwrapSchema<
    (typeof CreateworldgenerationjobModel)[k]
  >
}
