export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud_search':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.debug':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.indexing':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.query':
          "Search your organization's data in the Cloud Search index",
        'https://www.googleapis.com/auth/cloud_search.settings':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.settings.indexing':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.settings.query':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.stats':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.stats.indexing':
          "Index and serve your organization's data with Cloud Search",
      },
    },
  },
  type: 'oauth2',
} as const

export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud_search':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.debug':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.indexing':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.query':
          "Search your organization's data in the Cloud Search index",
        'https://www.googleapis.com/auth/cloud_search.settings':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.settings.indexing':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.settings.query':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.stats':
          "Index and serve your organization's data with Cloud Search",
        'https://www.googleapis.com/auth/cloud_search.stats.indexing':
          "Index and serve your organization's data with Cloud Search",
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
