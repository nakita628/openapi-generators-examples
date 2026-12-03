export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'Read [the introduction for how to make authenticated requests](#description/authentication).\n',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://lichess.org/oauth',
      tokenUrl: 'https://lichess.org/api/token',
      scopes: {
        'preference:read': 'Read your preferences',
        'preference:write': 'Write your preferences',
        'email:read': 'Read your email address',
        'engine:read': 'Read your external engines',
        'engine:write': 'Create, update, delete your external engines',
        'challenge:read': 'Read incoming challenges',
        'challenge:write': 'Create, accept, decline challenges',
        'challenge:bulk': 'Create, delete, query bulk pairings',
        'study:read': 'Read private studies and broadcasts',
        'study:write': 'Create, update, delete studies and broadcasts',
        'tournament:write': 'Create tournaments',
        'racer:write': 'Create and join puzzle races',
        'puzzle:read': 'Read puzzle activity',
        'puzzle:write': 'Write puzzle activity',
        'team:read': 'Read private team information',
        'team:write': 'Join, leave teams',
        'team:lead': 'Manage teams (kick members, send PMs)',
        'follow:read': 'Read followed players',
        'follow:write': 'Follow and unfollow other players',
        'msg:write': 'Send private messages to other players',
        'note:write': 'Write notes on other players',
        'board:play': 'Play with the Board API',
        'bot:play':
          'Play with the Bot API. Only for [Bot accounts](#tag/bot/POST/api/bot/account/upgrade)',
        'web:mod': 'Use moderator tools (within the bounds of your permissions)',
      },
    },
  },
} as const
