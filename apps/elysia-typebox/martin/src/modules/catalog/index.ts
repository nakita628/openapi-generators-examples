import { Elysia } from 'elysia'
import {
  CatalogSchema,
  FontFormatSchema,
  RenderingSettingsSchema,
  StyleKindSchema,
} from '../../components/schemas'
import { CatalogModel } from './model'

export const catalog = new Elysia()
  .model({
    Catalog: CatalogSchema,
    FontFormat: FontFormatSchema,
    RenderingSettings: RenderingSettingsSchema,
    StyleKind: StyleKindSchema,
  })
  .get('/catalog', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Catalog' },
    detail: { tags: ['crate::srv'], operationId: 'get_catalog' },
  })
