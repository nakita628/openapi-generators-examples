import { Hono } from 'hono'
import {
  getWageprojectionCladataCollectiveLaborAgreementIdHandler,
  getWageprojectionCollectivelaboragreementsHandler,
} from '../routes'

export const wageprojectionHandler = new Hono()
  .get(
    '/wageprojection/cladata/:collectiveLaborAgreementId',
    getWageprojectionCladataCollectiveLaborAgreementIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/wageprojection/collectivelaboragreements',
    getWageprojectionCollectivelaboragreementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
