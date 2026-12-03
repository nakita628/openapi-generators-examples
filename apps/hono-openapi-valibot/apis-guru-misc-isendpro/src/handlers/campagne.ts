import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErreurSchema } from '../components'

export const campagneHandler = new Hono().get(
  '/campagne',
  describeRoute({
    description:
      "Retourne les SMS envoyés sur une période donnée en fonction d'une date de début et d'une date de fin. \n\nLes dates sont au format YYYY-MM-DD hh:mm. \n\nLe fichier rapport de campagne est sous la forme d'un fichier zip + contenant un fichier csv contenant le détail des envois.\n",
    operationId: 'getCampagne',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(v.file()) },
          file: { schema: resolver(v.file()) },
        },
        description: 'Successful response',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(ErreurSchema) },
          file: { schema: resolver(ErreurSchema) },
        },
        description: 'Erreur',
      },
    },
    summary: 'Retourne les SMS envoyés sur une période donnée',
    tags: ['campagne'],
  }),
  validator(
    'query',
    v.object({
      keyid: v.string(),
      rapportCampagne: v.literal('1'),
      date_deb: v.string(),
      date_fin: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
