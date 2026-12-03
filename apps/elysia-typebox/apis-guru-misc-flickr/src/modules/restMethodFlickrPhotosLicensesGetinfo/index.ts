import { Elysia } from 'elysia'
import { StatSchema } from '../../components/schemas'
import { RestMethodFlickrPhotosLicensesGetinfoModel } from './model'

export const restMethodFlickrPhotosLicensesGetinfo = new Elysia()
  .model({ Stat: StatSchema })
  .get('/rest?method=flickr.photos.licenses.getInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotosLicensesGetinfoModel.getLicenseByIDQuery,
    response: { 200: RestMethodFlickrPhotosLicensesGetinfoModel.getLicenseByIDResponse200 },
    detail: {
      tags: ['Public'],
      description: 'Fetches a list of available photo licenses for Flickr',
      operationId: 'getLicenseByID',
    },
  })
