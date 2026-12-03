import { Elysia } from 'elysia'
import { SiteModel } from './model'

export const site = new Elysia().get('/site/basic-info.json', () => { throw new Error('Not implemented') }, {
  response: { 200: SiteModel.getSiteBasicInfoResponse200 },
  detail: {
    tags: ['Site'],
    summary: 'Get site basic info',
    description: 'Can be used to fetch basic info about a site',
    operationId: 'getSiteBasicInfo',
  },
})
