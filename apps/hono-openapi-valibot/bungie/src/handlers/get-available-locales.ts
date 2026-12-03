import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { CEDictionaryOfstringAndstringResponse } from '../components'

export const getAvailableLocalesHandler = new Hono().get(
  '/GetAvailableLocales/',
  describeRoute({
    tags: [''],
    description: 'List of available localization cultures',
    operationId: '.GetAvailableLocales',
    responses: { '200': CEDictionaryOfstringAndstringResponse },
    deprecated: false,
  }),
  (c) => { throw new Error('Not implemented') },
)
