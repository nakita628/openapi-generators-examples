import { Hono } from 'hono'
import {
  getWhatsappCampaignsHandler,
  postWhatsappCampaignsHandler,
  getWhatsappCampaignsConfigHandler,
  postWhatsappCampaignsTemplateHandler,
  getWhatsappCampaignsTemplateListHandler,
  postWhatsappCampaignsTemplateApprovalTemplateIdHandler,
  getWhatsappCampaignsCampaignIdHandler,
  putWhatsappCampaignsCampaignIdHandler,
  deleteWhatsappCampaignsCampaignIdHandler,
} from '../routes'

export const whatsappCampaignsHandler = new Hono()
  .get(
    '/whatsappCampaigns',
    getWhatsappCampaignsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whatsappCampaigns',
    postWhatsappCampaignsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whatsappCampaigns/config',
    getWhatsappCampaignsConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whatsappCampaigns/template',
    postWhatsappCampaignsTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whatsappCampaigns/template-list',
    getWhatsappCampaignsTemplateListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/whatsappCampaigns/template/approval/:templateId',
    postWhatsappCampaignsTemplateApprovalTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/whatsappCampaigns/:campaignId',
    getWhatsappCampaignsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/whatsappCampaigns/:campaignId',
    putWhatsappCampaignsCampaignIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/whatsappCampaigns/:campaignId',
    deleteWhatsappCampaignsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
