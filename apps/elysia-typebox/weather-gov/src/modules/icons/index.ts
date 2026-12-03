import { Elysia, t } from 'elysia'
import { IconsModel } from './model'

export const icons = new Elysia()
  .get('/icons/:set/:timeOfDay/:first', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IconsModel.iconsParams,
    query: IconsModel.iconsQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      operationId: 'icons',
    },
  })
  .get('/icons/:set/:timeOfDay/:first/:second', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IconsModel.iconsDualConditionParams,
    query: IconsModel.iconsDualConditionQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      operationId: 'iconsDualCondition',
    },
  })
  .get('/icons', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of icon codes and textual descriptions. Icon services in API are deprecated.',
      operationId: 'icons_summary',
    },
  })
