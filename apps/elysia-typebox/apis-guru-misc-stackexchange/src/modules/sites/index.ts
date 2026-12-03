import { Elysia, t } from 'elysia'
import { SitesModel } from './model'

export const sites = new Elysia().get('/sites', ({ query }) => { throw new Error('Not implemented') }, {
  query: SitesModel.getSitesQuery,
  response: {
    200: t.Void(),
    400: t.Void(),
    401: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    406: t.Void(),
    500: t.Void(),
    502: t.Void(),
    503: t.Void(),
  },
  detail: {
    tags: [],
    description:
      'Returns all sites in the network.\n \nThis method allows for discovery of new sites, and changes to existing ones. Be aware that unlike normal API methods, this method should be fetched very infrequently, it is very unusual for these values to change more than once on any given day. It is suggested that you cache its return for at least one day, unless your app encounters evidence that it has changed (such as from the /info method).\n \nThe pagesize parameter for this method is unbounded, in acknowledgement that for many applications repeatedly fetching from /sites would complicate start-up tasks needlessly.\n \nThis method returns a list of sites.\n',
    operationId: 'getSites',
  },
})
