export const BearerSecurityScheme = {
  bearerFormat: 'bearer',
  scheme: 'bearer',
  type: 'http',
} as const

export const Oauth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: '/oauth/authorize',
      scopes: {
        create: 'Create new albums, channels, and so on',
        delete: 'Delete videos, albums, channels, and so on',
        edit: 'Edit existing videos, albums, channels, and so on',
        email: 'Access to email addresses',
        interact:
          "Interact with Vimeo resources on a member's behalf, such as liking a video or following another member",
        private: 'Access private member data',
        promo_codes: 'Add, remove, and review Vimeo On Demand promotions',
        public: 'Access public member data',
        purchase: 'Purchase content',
        purchased: "Access a member's Vimeo On Demand purchase history",
        stats: 'Access video stats',
        upload: 'Upload videos',
        video_files: 'Access video files belonging to members with a PRO subscription or higher',
      },
      tokenUrl: '/oauth/access_token',
    },
    clientCredentials: {
      scopes: {
        create: 'Create new albums, channels, and so on',
        delete: 'Delete videos, albums, channels, and so on',
        edit: 'Edit existing videos, albums, channels, and so on',
        email: 'Access to email addresses',
        interact:
          "Interact with Vimeo resources on a member's behalf, such as liking a video or following another member",
        private: 'Access private member data',
        promo_codes: 'Add, remove, and review Vimeo On Demand promotions',
        public: 'Access public member data',
        purchase: 'Purchase content',
        purchased: "Access a member's Vimeo On Demand purchase history",
        stats: 'Access video stats',
        upload: 'Upload videos',
        video_files: 'Access video files belonging to members with a PRO subscription or higher',
      },
      tokenUrl: '/oauth/authorize/client',
    },
  },
  type: 'oauth2',
} as const
