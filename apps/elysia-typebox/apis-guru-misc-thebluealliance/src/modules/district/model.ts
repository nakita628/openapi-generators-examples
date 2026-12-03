import { t, type UnwrapSchema } from 'elysia'
import {
  DistrictRankingSchema,
  EventSchema,
  EventSimpleSchema,
  TeamSchema,
  TeamSimpleSchema,
} from '../../components/schemas'

export const DistrictModel = {
  getDistrictEventsParams: t.Object({ district_key: t.String() }),
  getDistrictEventsHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getDistrictEventsResponse200: t.Array(EventSchema),
  getDistrictEventsKeysParams: t.Object({ district_key: t.String() }),
  getDistrictEventsKeysHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getDistrictEventsKeysResponse200: t.Array(t.String(), { description: 'Array of Event Keys' }),
  getDistrictEventsSimpleParams: t.Object({ district_key: t.String() }),
  getDistrictEventsSimpleHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getDistrictEventsSimpleResponse200: t.Array(EventSimpleSchema),
  getDistrictRankingsParams: t.Object({ district_key: t.String() }),
  getDistrictRankingsHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getDistrictRankingsResponse200: t.Array(DistrictRankingSchema),
  getDistrictTeamsParams: t.Object({ district_key: t.String() }),
  getDistrictTeamsHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getDistrictTeamsResponse200: t.Array(TeamSchema),
  getDistrictTeamsKeysParams: t.Object({ district_key: t.String() }),
  getDistrictTeamsKeysHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getDistrictTeamsKeysResponse200: t.Array(t.String(), { description: 'Array of Team Keys' }),
  getDistrictTeamsSimpleParams: t.Object({ district_key: t.String() }),
  getDistrictTeamsSimpleHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getDistrictTeamsSimpleResponse200: t.Array(TeamSimpleSchema),
} as const

export type DistrictModel = {
  [k in keyof typeof DistrictModel]: UnwrapSchema<(typeof DistrictModel)[k]>
}
