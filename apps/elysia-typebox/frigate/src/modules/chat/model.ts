import { t, type UnwrapSchema } from 'elysia'

export const ChatModel = {
  get_tools_chat_tools_getResponse200: t.Unknown(),
  execute_tool_chat_execute_postResponse200: t.Unknown(),
  chat_completion_chat_completion_postResponse200: t.Unknown(),
} as const

export type ChatModel = { [k in keyof typeof ChatModel]: UnwrapSchema<(typeof ChatModel)[k]> }
