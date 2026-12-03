import { Elysia } from 'elysia'
import { ErreurSchema, ErreurEtatSchema, ErreurEtatEtatSchema } from '../../components/schemas'
import { CampagneModel } from './model'

export const campagne = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
  })
  .get('/campagne', ({ query }) => { throw new Error('Not implemented') }, {
    query: CampagneModel.getCampagneQuery,
    response: { 200: CampagneModel.getCampagneResponse200, 400: 'Erreur' },
    detail: {
      tags: ['campagne'],
      summary: 'Retourne les SMS envoyés sur une période donnée',
      description:
        "Retourne les SMS envoyés sur une période donnée en fonction d'une date de début et d'une date de fin. \n\nLes dates sont au format YYYY-MM-DD hh:mm. \n\nLe fichier rapport de campagne est sous la forme d'un fichier zip + contenant un fichier csv contenant le détail des envois.\n",
      operationId: 'getCampagne',
    },
  })
