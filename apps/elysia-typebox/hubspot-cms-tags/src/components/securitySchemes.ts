export const DeveloperHapikeySecurityScheme = {
  type: 'apiKey',
  name: 'hapikey',
  in: 'query',
} as const

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'cms.blogs.blog_posts.read': '', content: '' },
    },
  },
  'x-hubspot-app-availability': {
    'cms.blogs.blog_posts.read': { user: ['public', 'private'], developer: false },
    content: { portal: ['public', 'private'], developer: false },
  },
} as const
