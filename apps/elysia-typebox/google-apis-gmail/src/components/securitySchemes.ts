export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://mail.google.com/':
          'Read, compose, send, and permanently delete all your email from Gmail',
        'https://www.googleapis.com/auth/gmail.addons.current.action.compose':
          'Manage drafts and send emails when you interact with the add-on',
        'https://www.googleapis.com/auth/gmail.addons.current.message.action':
          'View your email messages when you interact with the add-on',
        'https://www.googleapis.com/auth/gmail.addons.current.message.metadata':
          'View your email message metadata when the add-on is running',
        'https://www.googleapis.com/auth/gmail.addons.current.message.readonly':
          'View your email messages when the add-on is running',
        'https://www.googleapis.com/auth/gmail.compose': 'Manage drafts and send emails',
        'https://www.googleapis.com/auth/gmail.insert': 'Add emails into your Gmail mailbox',
        'https://www.googleapis.com/auth/gmail.labels': 'See and edit your email labels',
        'https://www.googleapis.com/auth/gmail.metadata':
          'View your email message metadata such as labels and headers, but not the email body',
        'https://www.googleapis.com/auth/gmail.modify':
          'Read, compose, and send emails from your Gmail account',
        'https://www.googleapis.com/auth/gmail.readonly': 'View your email messages and settings',
        'https://www.googleapis.com/auth/gmail.send': 'Send email on your behalf',
        'https://www.googleapis.com/auth/gmail.settings.basic':
          'See, edit, create, or change your email settings and filters in Gmail',
        'https://www.googleapis.com/auth/gmail.settings.sharing':
          'Manage your sensitive mail settings, including who can manage your mail',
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
        'https://mail.google.com/':
          'Read, compose, send, and permanently delete all your email from Gmail',
        'https://www.googleapis.com/auth/gmail.addons.current.action.compose':
          'Manage drafts and send emails when you interact with the add-on',
        'https://www.googleapis.com/auth/gmail.addons.current.message.action':
          'View your email messages when you interact with the add-on',
        'https://www.googleapis.com/auth/gmail.addons.current.message.metadata':
          'View your email message metadata when the add-on is running',
        'https://www.googleapis.com/auth/gmail.addons.current.message.readonly':
          'View your email messages when the add-on is running',
        'https://www.googleapis.com/auth/gmail.compose': 'Manage drafts and send emails',
        'https://www.googleapis.com/auth/gmail.insert': 'Add emails into your Gmail mailbox',
        'https://www.googleapis.com/auth/gmail.labels': 'See and edit your email labels',
        'https://www.googleapis.com/auth/gmail.metadata':
          'View your email message metadata such as labels and headers, but not the email body',
        'https://www.googleapis.com/auth/gmail.modify':
          'Read, compose, and send emails from your Gmail account',
        'https://www.googleapis.com/auth/gmail.readonly': 'View your email messages and settings',
        'https://www.googleapis.com/auth/gmail.send': 'Send email on your behalf',
        'https://www.googleapis.com/auth/gmail.settings.basic':
          'See, edit, create, or change your email settings and filters in Gmail',
        'https://www.googleapis.com/auth/gmail.settings.sharing':
          'Manage your sensitive mail settings, including who can manage your mail',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
} as const
