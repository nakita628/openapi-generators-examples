import { Elysia } from 'elysia'
import {
  ErrorSchema,
  GameHighScoreSchema,
  ResponseParametersSchema,
  UserSchema,
} from '../../components/schemas'
import { GetgamehighscoresModel } from './model'

export const getgamehighscores = new Elysia()
  .model({
    Error: ErrorSchema,
    GameHighScore: GameHighScoreSchema,
    ResponseParameters: ResponseParametersSchema,
    User: UserSchema,
  })
  .post('/getGameHighScores', ({ body }) => { throw new Error('Not implemented') }, {
    body: GetgamehighscoresModel.postGetGameHighScoresBody,
    response: { 200: GetgamehighscoresModel.postGetGameHighScoresResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to get data for high score tables. Will return the score of the specified user and several of their neighbors in a game. On success, returns an *Array* of [GameHighScore](https://core.telegram.org/bots/api/#gamehighscore) objects.\n\nThis method will currently return scores for the target user, plus two of their closest neighbors on each side. Will also return the top three users if the user and his neighbors are not among them. Please note that this behavior is subject to change.',
      operationId: 'postGetGameHighScores',
    },
  })
