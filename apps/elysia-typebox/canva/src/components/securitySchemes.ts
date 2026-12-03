export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' } as const

export const OauthClientCredentialsSecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: {
        'service:design:content:write': "Create designs on the app's behalf.",
        'service:design:content:read': "View the contents of the app's designs.",
        'service:design:meta:read': "View the metadata of the app's designs.",
        'service:folder:write':
          "Move designs, assets, and folders between folders on the app's behalf.",
        'service:asset:write': "Upload assets on the app's behalf.",
        'service:asset:read': "View the metadata for the app's assets, such as uploaded images.",
        'service:brandtemplate:meta:read':
          "View the metadata of the brand templates associated with the developer's brand.",
        'service:brandtemplate:content:read':
          "Read the content of the brand templates associated with the developer's brand.",
      },
      tokenUrl: 'https://api.canva.com/auth/v1/oauth/token',
    },
  },
  type: 'oauth2',
} as const

export const OauthAuthCodeSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://www.canva.com/api/oauth/authorize',
      scopes: {
        'design:content:read': "View the contents of the user's designs.",
        'design:meta:read': "View the metadata of the user's designs.",
        'design:content:write': "Create designs on the user's behalf.",
        'folder:read':
          "View the metadata and contents of the user's folders, including their **Projects**\nfolder.",
        'folder:write':
          "Add, move, or remove the user's folders. It also lets you edit folder metadata,\nsuch as the folder's name.",
        'folder:permission:write':
          "Set, update, or remove permissions assigned to the user's folders.",
        'asset:read': "View the metadata for the user's assets, such as uploaded images.",
        'asset:write': "Upload, update, or delete assets on the user's behalf.",
        'comment:read': "View the comments on the user's designs, and the associated metadata.",
        'comment:write': "Create comments and replies on the user's designs.",
        'collaboration:event': 'Receive webhook notifications about events relevant to the user.',
        'brandtemplate:meta:read':
          "View the metadata of the brand templates associated with the user's brand.",
        'brandtemplate:content:read':
          "Read the content of the brand templates associated with the user's brand.",
        'brandtemplate:content:write': "Publish brand templates associated with the user's brand.",
        'profile:read': "Read a user's profile and account information.",
        openid: 'Read user information through Open ID Connect (OIDC).',
        profile: 'Read user profile information through OIDC.',
        email: 'Read user email address through OIDC.',
      },
      tokenUrl: 'https://api.canva.com/rest/v1/oauth/token',
    },
  },
  type: 'oauth2',
} as const
