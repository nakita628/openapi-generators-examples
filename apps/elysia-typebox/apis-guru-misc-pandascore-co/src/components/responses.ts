import { t } from 'elysia'
import {
  AdditionIncidentsSchema,
  BettingLeagueSchema,
  BettingLeaguesSchema,
  BettingMatchSchema,
  BettingMatchesMarketsSchema,
  BettingMatchesSchema,
  BettingSerieSchema,
  BettingSeriesSchema,
  BettingTournamentSchema,
  BettingTournamentsSchema,
  BracketsSchema,
  ChangeIncidentsSchema,
  DeletionIncidentsSchema,
  EsportSchema,
  EsportsSchema,
  IncidentsSchema,
  LeagueSchema,
  LeaguesSchema,
  LivesSchema,
  MarketSchema,
  MarketsSchema,
  MatchMarketsSchema,
  MatchOpponentsObjectSchema,
  MatchSchema,
  MatchesSchema,
  PlayerSchema,
  PlayersSchema,
  SerieSchema,
  SeriesSchema,
  ShortTournamentsSchema,
  ShortVideogameVersionsSchema,
  StandingsSchema,
  TeamSchema,
  TeamsSchema,
  TournamentRostersSchema,
  TournamentSchema,
  VideogameSchema,
  VideogamesSchema,
} from './schemas'

export const AdditionIncidentsResponseSchema = AdditionIncidentsSchema

export const BettingLeagueResponseSchema = BettingLeagueSchema

export const BettingLeaguesResponseSchema = BettingLeaguesSchema

export const BettingMatchResponseSchema = BettingMatchSchema

export const BettingMatchesResponseSchema = BettingMatchesSchema

export const BettingMatchesMarketsResponseSchema = BettingMatchesMarketsSchema

export const BettingSerieResponseSchema = BettingSerieSchema

export const BettingSeriesResponseSchema = BettingSeriesSchema

export const BettingTournamentResponseSchema = BettingTournamentSchema

export const BettingTournamentsResponseSchema = BettingTournamentsSchema

export const BracketsResponseSchema = BracketsSchema

export const ChangeIncidentsResponseSchema = ChangeIncidentsSchema

export const DeletionIncidentsResponseSchema = DeletionIncidentsSchema

export const Error400ResponseSchema = t.Object({ error: t.Optional(t.String()) })

export const Error401ResponseSchema = t.Object({ error: t.Optional(t.String()) })

export const Error403ResponseSchema = t.Object({ error: t.Optional(t.String()) })

export const Error404ResponseSchema = t.Object({ error: t.Optional(t.String()) })

export const Error422ResponseSchema = t.Object({ error: t.Optional(t.String()) })

export const EsportResponseSchema = EsportSchema

export const EsportsResponseSchema = EsportsSchema

export const IncidentsResponseSchema = IncidentsSchema

export const LeagueResponseSchema = LeagueSchema

export const LeaguesResponseSchema = LeaguesSchema

export const LivesResponseSchema = LivesSchema

export const MarketResponseSchema = MarketSchema

export const MarketsResponseSchema = MarketsSchema

export const MatchResponseSchema = MatchSchema

export const MatchMarketsResponseSchema = MatchMarketsSchema

export const MatchOpponentsObjectResponseSchema = MatchOpponentsObjectSchema

export const MatchesResponseSchema = MatchesSchema

export const PlayerResponseSchema = PlayerSchema

export const PlayersResponseSchema = PlayersSchema

export const SerieResponseSchema = SerieSchema

export const SeriesResponseSchema = SeriesSchema

export const ShortTournamentsResponseSchema = ShortTournamentsSchema

export const ShortVideogameVersionsResponseSchema = ShortVideogameVersionsSchema

export const StandingsResponseSchema = StandingsSchema

export const TeamResponseSchema = TeamSchema

export const TeamsResponseSchema = TeamsSchema

export const TournamentResponseSchema = TournamentSchema

export const TournamentRostersResponseSchema = TournamentRostersSchema

export const VideogameResponseSchema = VideogameSchema

export const VideogamesResponseSchema = VideogamesSchema
