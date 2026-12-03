export const OAuth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.shop-pro.jp/oauth/authorize',
      scopes: {
        read_inline_script_tags: 'インラインスクリプトタグの取得',
        read_script_tags: 'スクリプトタグの取得(deprecated)',
        read_shop_script_tags: 'ショップページへのスクリプトタグの取得',
        write_application_charge: '課金データを作成',
        write_inline_script_tags: 'インラインスクリプトタグの登録',
        write_script_tags: 'スクリプトタグの登録(deprecated)',
        write_shop_script_tags: 'ショップページへのスクリプトタグの登録',
      },
      tokenUrl: 'https://api.shop-pro.jp/oauth/token',
    },
  },
  type: 'oauth2',
} as const
