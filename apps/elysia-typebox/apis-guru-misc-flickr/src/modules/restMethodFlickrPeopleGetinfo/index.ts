import { Elysia } from 'elysia'
import { CoverSchema, PersonSchema, PhotoURLsSchema, StatSchema } from '../../components/schemas'
import { RestMethodFlickrPeopleGetinfoModel } from './model'

export const restMethodFlickrPeopleGetinfo = new Elysia()
  .model({ Cover: CoverSchema, Person: PersonSchema, PhotoURLs: PhotoURLsSchema, Stat: StatSchema })
  .get('/rest?method=flickr.people.getInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPeopleGetinfoModel.getPersonByIDQuery,
    response: { 200: RestMethodFlickrPeopleGetinfoModel.getPersonByIDResponse200 },
    detail: { tags: ['Public'], description: 'Returns a person', operationId: 'getPersonByID' },
  })
