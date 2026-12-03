import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(type('File')) },
          file: { schema: resolver(type('File')) },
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
    type({ keyid: 'string', rapportCampagne: "'1'", date_deb: 'string', date_fin: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
