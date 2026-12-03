import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getNotetakerKey() {
  return ['notetaker'] as const
}

export function getGetNotetaker202609ConversationRecapObjectTypeIdObjectIdKey(
  params: Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0],
  params2: Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0],
) {
  return [
    'notetaker',
    '/notetaker/2026-09/conversation/recap/{objectTypeId}/{objectId}',
    params,
    params2,
  ] as const
}

export function useGetNotetaker202609ConversationRecapObjectTypeIdObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0],
  params2: Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotetaker202609ConversationRecapObjectTypeIdObjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notetaker['2026-09'].conversation
          .recap(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotetaker202609ConversationRecapObjectTypeIdObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.notetaker)['2026-09']['conversation']['recap']>[0],
  params2: Parameters<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotetaker202609ConversationRecapObjectTypeIdObjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.notetaker)['2026-09']['conversation']['recap']>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notetaker['2026-09'].conversation
          .recap(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
