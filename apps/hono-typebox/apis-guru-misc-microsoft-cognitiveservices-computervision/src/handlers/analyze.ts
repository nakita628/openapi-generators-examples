import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImageUrlSchema } from '../components'

export const analyzeHandler = new Hono().post(
  '/analyze',
  tbValidator(
    'query',
    Type.Object({
      visualFeatures: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('ImageType'),
            Type.Literal('Faces'),
            Type.Literal('Adult'),
            Type.Literal('Categories'),
            Type.Literal('Color'),
            Type.Literal('Tags'),
            Type.Literal('Description'),
            Type.Literal('Objects'),
            Type.Literal('Brands'),
          ]),
        ),
      ),
      details: Type.Optional(
        Type.Array(Type.Union([Type.Literal('Celebrities'), Type.Literal('Landmarks')])),
      ),
      language: Type.Optional(
        Type.Union(
          [
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('ja'),
            Type.Literal('pt'),
            Type.Literal('zh'),
          ],
          { default: 'en' },
        ),
      ),
      descriptionExclude: Type.Optional(
        Type.Array(Type.Union([Type.Literal('Celebrities'), Type.Literal('Landmarks')])),
      ),
    }),
  ),
  tbValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
