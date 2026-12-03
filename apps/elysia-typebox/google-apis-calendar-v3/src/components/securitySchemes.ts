export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/calendar':
          'See, edit, share, and permanently delete all the calendars you can access using Google Calendar',
        'https://www.googleapis.com/auth/calendar.events':
          'View and edit events on all your calendars',
        'https://www.googleapis.com/auth/calendar.events.readonly':
          'View events on all your calendars',
        'https://www.googleapis.com/auth/calendar.readonly':
          'See and download any calendar you can access using your Google Calendar',
        'https://www.googleapis.com/auth/calendar.settings.readonly': 'View your Calendar settings',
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
        'https://www.googleapis.com/auth/calendar':
          'See, edit, share, and permanently delete all the calendars you can access using Google Calendar',
        'https://www.googleapis.com/auth/calendar.events':
          'View and edit events on all your calendars',
        'https://www.googleapis.com/auth/calendar.events.readonly':
          'View events on all your calendars',
        'https://www.googleapis.com/auth/calendar.readonly':
          'See and download any calendar you can access using your Google Calendar',
        'https://www.googleapis.com/auth/calendar.settings.readonly': 'View your Calendar settings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
