import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { DictionaryOfstringAndCoreSystemResponse } from '../components'

export const userSystemOverridesHandler = new Hono().get(
  '/UserSystemOverrides/',
  describeRoute({
    tags: [''],
    description:
      'Get the user-specific system overrides that should be respected alongside common systems.',
    operationId: '.GetUserSystemOverrides',
    responses: { '200': DictionaryOfstringAndCoreSystemResponse },
    deprecated: false,
  }),
  (c) => { throw new Error('Not implemented') },
)
