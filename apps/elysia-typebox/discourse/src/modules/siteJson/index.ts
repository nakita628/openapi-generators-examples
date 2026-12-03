import { Elysia } from 'elysia'
import { SiteJsonModel } from './model'

export const siteJson = new Elysia().get('/site.json', () => { throw new Error('Not implemented') }, {
  response: { 200: SiteJsonModel.getSiteResponse200 },
  detail: {
    tags: ['Site', 'Categories'],
    summary: 'Get site info',
    description: 'Can be used to fetch all categories and subcategories',
    operationId: 'getSite',
  },
})
