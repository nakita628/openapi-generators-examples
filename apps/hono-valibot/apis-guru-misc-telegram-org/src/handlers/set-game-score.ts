import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setGameScoreHandler = new Hono().post(
  '/setGameScore',
  sValidator(
    'json',
    v.object({
      chat_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
          ),
        ),
      ),
      disable_edit_message: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass True, if the game message should not be automatically edited to include the current scoreboard',
          ),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
          ),
        ),
      ),
      inline_message_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          ),
        ),
      ),
      message_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
          ),
        ),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('New score, must be non-negative'),
      ),
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier')),
    }),
  ),
  sValidator(
    'form',
    v.object({
      chat_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
          ),
        ),
      ),
      disable_edit_message: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass True, if the game message should not be automatically edited to include the current scoreboard',
          ),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
          ),
        ),
      ),
      inline_message_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          ),
        ),
      ),
      message_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
          ),
        ),
      ),
      score: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('New score, must be non-negative'),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('User identifier'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
