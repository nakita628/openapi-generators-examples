import { t, type UnwrapSchema } from 'elysia'
import {
  PortfolioAbcModelSchema,
  PortfolioModelSchema,
  PortfolioXyzModelSchema,
} from '../../components/schemas'

export const PortfolioModel = {
  postPortfolioHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPortfolioResponse200: t.Array(PortfolioModelSchema),
  postPortfolioAbcHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPortfolioAbcResponse200: t.Array(PortfolioAbcModelSchema),
  postPortfolioFileToPortfolioHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPortfolioFileToPortfolioBody: t.Form({ File: t.File() }),
  postPortfolioForecastPerformanceRewindHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPortfolioXyzHeaders: t.Object({ token: t.Optional(t.String()) }),
  postPortfolioXyzResponse200: t.Array(PortfolioXyzModelSchema),
} as const

export type PortfolioModel = {
  [k in keyof typeof PortfolioModel]: UnwrapSchema<(typeof PortfolioModel)[k]>
}
