import { Elysia } from 'elysia'
import { DriverRaceSchema, RaceSchema, RaceResultSchema } from '../../components/schemas'
import { RaceresultModel } from './model'

export const raceresult = new Elysia()
  .model({ DriverRace: DriverRaceSchema, Race: RaceSchema, RaceResult: RaceResultSchema })
  .get('/:format/raceresult/:raceid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RaceresultModel.RaceResultsParams,
    response: { 200: 'RaceResult' },
    detail: { tags: [], summary: 'Race Results', operationId: 'RaceResults' },
  })
