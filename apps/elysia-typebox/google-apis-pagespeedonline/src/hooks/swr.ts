import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getPagespeedonlineKey() {
  return ['pagespeedonline'] as const
}

export function getGetPagespeedonlineV5RunPagespeedKey(
  options: Parameters<typeof client.pagespeedonline.v5.runPagespeed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pagespeedonline', '/pagespeedonline/v5/runPagespeed', keyArgs] as const
}

export function useGetPagespeedonlineV5RunPagespeed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pagespeedonline.v5.runPagespeed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPagespeedonlineV5RunPagespeedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pagespeedonline.v5.runPagespeed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPagespeedonlineV5RunPagespeed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.pagespeedonline.v5.runPagespeed.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPagespeedonlineV5RunPagespeedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.pagespeedonline.v5.runPagespeed.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.pagespeedonline.v5.runPagespeed.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
