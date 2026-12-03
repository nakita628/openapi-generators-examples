export const OauthSecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://circuitsandbox.net/oauth/authorize',
      scopes: {
        ALL: 'allows full access to all functionalities of the REST API',
        CALLS: 'allows to start or join real time collaboration session',
        CALL_RECORDING: 'allows to record a call',
        CREATE_CONVERSATIONS_CONTENT: 'Create content of conversations',
        CREATE_SPACE_CONTENT: '*Originally missing*',
        DELETE_CONVERSATIONS_CONTENT: 'Delete content of conversations',
        DELETE_SPACE_CONTENT: '*Originally missing*',
        MANAGE_CONVERSATIONS: 'Manage conversations',
        MANAGE_PRESENCE: 'Manage presence state',
        MANAGE_SPACE: '*Originally missing*',
        MENTION_EVENT: 'allows to receive text item events in which the user was mentioned',
        MODERATE_CONVERSATIONS: 'MOderate conversations',
        ORGANIZE_CONVERSATIONS: 'Organize conversations',
        ORGANIZE_SPACE: '*Originally missing*',
        READ_CONVERSATIONS: 'allows to read conversations of the authenticated user',
        READ_SPACE: '*Originally missing*',
        READ_USER:
          'allows to read user information for all users that belong to the tenant of the authenticated user',
        READ_USER_PROFILE: 'allows to read the user profile of the authenticated user',
        SEARCH_CONVERSATIONS: 'Search conversations',
        UPDATE_CONVERSATION_CONTENT: 'Update content of conversations',
        UPDATE_SPACE_CONTENT: '*Originally missing*',
        USER_MANAGEMENT: 'allows to create, update and delete users',
        USER_TO_USER: 'User2User',
        WRITE_CONVERSATIONS:
          'allows to create and update conversations of the authenticated user or to post messages',
        WRITE_SPACE: '*Originally missing*',
        WRITE_USER_PROFILE: 'allows to update the user profile of the authenticated user',
      },
    },
  },
  type: 'oauth2',
} as const
