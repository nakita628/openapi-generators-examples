import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { NodeAddSchema, NodeSettingsSchema } from '../components'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['minimal'] }),
          composition: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('and')))
            .annotate({ jsonSchemaExamples: ['and'] }),
          select: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('node'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/nodes', sValidator('json', Schema.toStandardSchemaV1(NodeAddSchema)), (c) => { throw new Error('Not implemented') })
  .post('/nodes/applyPolicy', (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/pending',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['minimal'] }),
          composition: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('and')))
            .annotate({ jsonSchemaExamples: ['and'] }),
          select: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('node'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/pending/:nodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['accepted', 'refused']).annotate({
              description: 'New status of the pending node',
              jsonSchemaExamples: ['accepted'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ).annotate({ jsonSchemaExamples: ['minimal'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NodeSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:nodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['move', 'erase'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('move')))
            .annotate({ jsonSchemaExamples: ['move'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/applyPolicy',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData/:datasourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
          datasourceId: Schema.String.annotate({ jsonSchemaExamples: ['test-data-source'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId/inheritedProperties',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
