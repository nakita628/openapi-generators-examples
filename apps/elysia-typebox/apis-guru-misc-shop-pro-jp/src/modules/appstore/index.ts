import { Elysia } from 'elysia'
import { AppstoreModel } from './model'

export const appstore = new Elysia()
  .post('/appstore/v1/application_charges.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: AppstoreModel.postApplicationChargeBody,
    response: { 201: AppstoreModel.postApplicationChargeResponse201 },
    detail: {
      tags: ['application_charge'],
      summary: 'アプリ内課金データの作成',
      description:
        '「アプリ内課金」はすでにインストール済みのアプリ上において、利用者が追加の買い切りによる課金によって新たなアプリ内の機能を提供される場合などに、利用者へ買い切りの課金分の請求を行うための課金形式です。\n\nこの課金はプラン課金の情報に紐付かないため、リクエストされたタイミングで課金データが作成されます。また、同一のアプリ内課金IDで同じ利用者へ複数回請求を行うことも可能です。\n\nただし、アプリの基本機能として提供しているサービスを利用した量やその頻度などに伴って毎月異なった額の請求を行うような課金については、プラン課金の「従量による課金」の機能を使って請求を行う必要があります。\n',
      operationId: 'postApplicationCharge',
      security: [{ OAuth2: ['write_application_charge'] }],
    },
  })
  .delete('/appstore/v1/installation.json', () => { throw new Error('Not implemented') }, {
    response: { 200: AppstoreModel.deleteInstallationResponse200 },
    detail: {
      tags: ['uninstallation'],
      summary: 'アプリストアアプリのアンインストール',
      description:
        'このAPIは OAuth のアクセストークンに紐付くアプリケーションをショップから削除します。\nこのAPIを利用した場合、ショップオーナーがアンインストールした場合と異なり、アンインストールフックは実行されません。\n代わりにアンインストールフックで通知される情報は、このAPIのレスポンスに含まれています。\n\nアンインストール時の注意点については、[アプリのアンインストール](https://app.shop-pro.jp/open_api#section/API/アプリのインストール)を参照して下さい。\n',
      operationId: 'deleteInstallation',
      security: [{ OAuth2: [] }],
    },
  })
  .post(
    '/appstore/v1/recurring_application_charges/:recurringApplicationChargeId/usage_charges.json',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: AppstoreModel.createUsageChargeParams,
      headers: AppstoreModel.createUsageChargeHeaders,
      body: AppstoreModel.createUsageChargeBody,
      response: { 201: AppstoreModel.createUsageChargeResponse201 },
      detail: {
        tags: ['application_charge'],
        summary: '従量課金データの作成',
        description:
          'アプリ内で基本機能が利用された頻度に伴って毎月の請求が変動するようなアプリの場合は「従量課金」を使って利用者に変動分の請求を行うことができます。\n※無料お試し期間中のショップに対しては従量課金データを作成できません。\n',
        operationId: 'createUsageCharge',
        security: [{ OAuth2: ['write_application_charge'] }],
      },
    },
  )
  .get('/appstore/v1/script_tags.json', () => { throw new Error('Not implemented') }, {
    response: { 200: AppstoreModel.getShopScriptTagsResponse200 },
    detail: {
      tags: ['script'],
      summary: 'スクリプトタグの取得',
      operationId: 'getShopScriptTags',
      security: [{ OAuth2: ['read_shop_script_tags'] }],
    },
  })
  .post('/appstore/v1/script_tags.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: AppstoreModel.createShopScriptTagBody,
    response: { 200: AppstoreModel.createShopScriptTagResponse200 },
    detail: {
      tags: ['script'],
      summary: 'スクリプトタグの作成',
      operationId: 'createShopScriptTag',
      security: [{ OAuth2: ['write_shop_script_tags'] }],
    },
  })
