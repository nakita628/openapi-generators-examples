import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AccountAadhaarGenerateOTPKey() {
  return ['v1', '/v1/account/aadhaar/generateOTP', 'POST'] as const
}

export function usePostV1AccountAadhaarGenerateOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.aadhaar.generateOTP.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.aadhaar.generateOTP.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[0]
      options: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountAadhaarGenerateOTPKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.aadhaar.generateOTP.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[0]
        options: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[0]
            options: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account.aadhaar.generateOTP.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AccountAadhaarVerifyOTPKey() {
  return ['v1', '/v1/account/aadhaar/verifyOTP', 'POST'] as const
}

export function usePostV1AccountAadhaarVerifyOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.aadhaar.verifyOTP.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.aadhaar.verifyOTP.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[0]
      options: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountAadhaarVerifyOTPKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.aadhaar.verifyOTP.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[0]
        options: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[0]
            options: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account.aadhaar.verifyOTP.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountBenefitsKey() {
  return ['v1', '/v1/account/benefits'] as const
}

export function useGetV1AccountBenefits<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.benefits.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.benefits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.benefits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AccountBenefitsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.account.benefits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.benefits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountBenefits<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.benefits.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.benefits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.benefits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AccountBenefitsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.account.benefits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.benefits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AccountChangePasswdByAadhaarKey() {
  return ['v1', '/v1/account/change/passwd/byAadhaar', 'POST'] as const
}

export function usePostV1AccountChangePasswdByAadhaar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.byAadhaar.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.byAadhaar.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[0]
      options: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountChangePasswdByAadhaarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.change.passwd.byAadhaar.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[0]
        options: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[0]
            options: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account.change.passwd.byAadhaar.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AccountChangePasswdByMobileKey() {
  return ['v1', '/v1/account/change/passwd/byMobile', 'POST'] as const
}

export function usePostV1AccountChangePasswdByMobile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.byMobile.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.byMobile.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[0]
      options: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountChangePasswdByMobileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.change.passwd.byMobile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[0]
        options: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[0]
            options: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account.change.passwd.byMobile.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountChangePasswdGenerateAadhaarOTPKey() {
  return ['v1', '/v1/account/change/passwd/generateAadhaarOTP'] as const
}

export function useGetV1AccountChangePasswdGenerateAadhaarOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountChangePasswdGenerateAadhaarOTPKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.account.change.passwd.generateAadhaarOTP.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountChangePasswdGenerateAadhaarOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountChangePasswdGenerateAadhaarOTPKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.account.change.passwd.generateAadhaarOTP.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountChangePasswdGenerateMobileOTPKey() {
  return ['v1', '/v1/account/change/passwd/generateMobileOTP'] as const
}

export function useGetV1AccountChangePasswdGenerateMobileOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.change.passwd.generateMobileOTP.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountChangePasswdGenerateMobileOTPKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.account.change.passwd.generateMobileOTP.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountChangePasswdGenerateMobileOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.change.passwd.generateMobileOTP.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountChangePasswdGenerateMobileOTPKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.account.change.passwd.generateMobileOTP.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AccountChangePasswordKey() {
  return ['v1', '/v1/account/change/password', 'POST'] as const
}

export function usePostV1AccountChangePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.password.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.password.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.account.change.password.post>[0]
      options: Parameters<typeof client.v1.account.change.password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.change.password.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.account.change.password.post>[0]
        options: Parameters<typeof client.v1.account.change.password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.account.change.password.post>[0]
            options: Parameters<typeof client.v1.account.change.password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account.change.password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountGetCardKey() {
  return ['v1', '/v1/account/getCard'] as const
}

export function useGetV1AccountGetCard<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getCard.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.getCard.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.getCard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AccountGetCardKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.account.getCard.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.getCard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountGetCard<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getCard.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.getCard.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.getCard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AccountGetCardKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.account.getCard.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.getCard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountGetPngCardKey() {
  return ['v1', '/v1/account/getPngCard'] as const
}

export function useGetV1AccountGetPngCard<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.getPngCard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountGetPngCardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.getPngCard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountGetPngCard<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.getPngCard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountGetPngCardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.getPngCard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountGetSvgCardKey() {
  return ['v1', '/v1/account/getSvgCard'] as const
}

export function useGetV1AccountGetSvgCard<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.getSvgCard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountGetSvgCardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.getSvgCard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountGetSvgCard<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.getSvgCard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AccountGetSvgCardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.getSvgCard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AccountProfileKey() {
  return ['v1', '/v1/account/profile'] as const
}

export function useGetV1AccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AccountProfileKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.account.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AccountProfileKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.account.profile.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AccountProfileKey() {
  return ['v1', '/v1/account/profile', 'POST'] as const
}

export function usePostV1AccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.profile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.account.profile.post>[0]
      options: Parameters<typeof client.v1.account.profile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.account.profile.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.account.profile.post>[0]
        options: Parameters<typeof client.v1.account.profile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.account.profile.post>[0]
            options: Parameters<typeof client.v1.account.profile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account.profile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AccountProfileKey() {
  return ['v1', '/v1/account/profile', 'DELETE'] as const
}

export function useDeleteV1AccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.profile.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.account.profile.delete>[0]
      options: Parameters<typeof client.v1.account.profile.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AccountProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.account.profile.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.account.profile.delete>[0]
        options: Parameters<typeof client.v1.account.profile.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.account.profile.delete>[0]
            options: Parameters<typeof client.v1.account.profile.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account.profile.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AccountQrCodeKey() {
  return ['v1', '/v1/account/qrCode'] as const
}

export function useGetV1AccountQrCode<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.qrCode.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AccountQrCodeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.qrCode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AccountQrCode<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.account.qrCode.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AccountQrCodeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.account.qrCode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AccountTokenKey() {
  return ['v1', '/v1/account/token', 'POST'] as const
}

export function usePostV1AccountToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.account.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.account.token.post>[0]
      options?: Parameters<typeof client.v1.account.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AccountTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.account.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.account.token.post>[0]
        options?: Parameters<typeof client.v1.account.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.account.token.post>[0]
            options?: Parameters<typeof client.v1.account.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.account.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthAuthPasswordKey() {
  return ['v1', '/v1/auth/authPassword', 'POST'] as const
}

export function usePostV1AuthAuthPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.authPassword.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.auth.authPassword.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.authPassword.post>[0]
      options?: Parameters<typeof client.v1.auth.authPassword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthAuthPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth.authPassword.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.authPassword.post>[0]
        options?: Parameters<typeof client.v1.auth.authPassword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.authPassword.post>[0]
            options?: Parameters<typeof client.v1.auth.authPassword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.authPassword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthAuthWithMobileKey() {
  return ['v1', '/v1/auth/authWithMobile', 'POST'] as const
}

export function usePostV1AuthAuthWithMobile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.authWithMobile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.authWithMobile.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.authWithMobile.post>[0]
      options?: Parameters<typeof client.v1.auth.authWithMobile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthAuthWithMobileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth.authWithMobile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.authWithMobile.post>[0]
        options?: Parameters<typeof client.v1.auth.authWithMobile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.authWithMobile.post>[0]
            options?: Parameters<typeof client.v1.auth.authWithMobile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.authWithMobile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthAuthWithMobileTokenKey() {
  return ['v1', '/v1/auth/authWithMobileToken', 'POST'] as const
}

export function usePostV1AuthAuthWithMobileToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.authWithMobileToken.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.authWithMobileToken.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.authWithMobileToken.post>[0]
      options?: Parameters<typeof client.v1.auth.authWithMobileToken.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthAuthWithMobileTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth.authWithMobileToken.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.authWithMobileToken.post>[0]
        options?: Parameters<typeof client.v1.auth.authWithMobileToken.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.authWithMobileToken.post>[0]
            options?: Parameters<typeof client.v1.auth.authWithMobileToken.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.authWithMobileToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AuthCertKey() {
  return ['v1', '/v1/auth/cert'] as const
}

export function useGetV1AuthCert<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.cert.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.auth.cert.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AuthCertKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.auth.cert.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AuthCert<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.cert.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.auth.cert.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AuthCertKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.auth.cert.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AuthConfirmWithAadhaarBioKey() {
  return ['v1', '/v1/auth/confirmWithAadhaarBio', 'POST'] as const
}

export function usePostV1AuthConfirmWithAadhaarBio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarBio.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarBio.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthConfirmWithAadhaarBioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarBio.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[0]
        options?: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[0]
            options?: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.confirmWithAadhaarBio.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthConfirmWithAadhaarOtpKey() {
  return ['v1', '/v1/auth/confirmWithAadhaarOtp', 'POST'] as const
}

export function usePostV1AuthConfirmWithAadhaarOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthConfirmWithAadhaarOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[0]
        options?: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[0]
            options?: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.confirmWithAadhaarOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthConfirmWithDemographicsKey() {
  return ['v1', '/v1/auth/confirmWithDemographics', 'POST'] as const
}

export function usePostV1AuthConfirmWithDemographics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithDemographics.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithDemographics.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthConfirmWithDemographicsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth.confirmWithDemographics.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[0]
        options?: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[0]
            options?: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.confirmWithDemographics.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthConfirmWithMobileOTPKey() {
  return ['v1', '/v1/auth/confirmWithMobileOTP', 'POST'] as const
}

export function usePostV1AuthConfirmWithMobileOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithMobileOTP.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithMobileOTP.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthConfirmWithMobileOTPKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth.confirmWithMobileOTP.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[0]
        options?: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[0]
            options?: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.confirmWithMobileOTP.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthConfirmWithPasswordKey() {
  return ['v1', '/v1/auth/confirmWithPassword', 'POST'] as const
}

export function usePostV1AuthConfirmWithPassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithPassword.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithPassword.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.confirmWithPassword.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithPassword.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthConfirmWithPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth.confirmWithPassword.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.confirmWithPassword.post>[0]
        options?: Parameters<typeof client.v1.auth.confirmWithPassword.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.confirmWithPassword.post>[0]
            options?: Parameters<typeof client.v1.auth.confirmWithPassword.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.confirmWithPassword.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthInitKey() {
  return ['v1', '/v1/auth/init', 'POST'] as const
}

export function usePostV1AuthInit<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.init.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.auth.init.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.init.post>[0]
      options?: Parameters<typeof client.v1.auth.init.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.auth.init.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.init.post>[0]
        options?: Parameters<typeof client.v1.auth.init.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.init.post>[0]
            options?: Parameters<typeof client.v1.auth.init.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.init.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuthResendAuthOTPKey() {
  return ['v1', '/v1/auth/resendAuthOTP', 'POST'] as const
}

export function usePostV1AuthResendAuthOTP<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.resendAuthOTP.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.auth.resendAuthOTP.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.auth.resendAuthOTP.post>[0]
      options?: Parameters<typeof client.v1.auth.resendAuthOTP.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuthResendAuthOTPKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.auth.resendAuthOTP.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.auth.resendAuthOTP.post>[0]
        options?: Parameters<typeof client.v1.auth.resendAuthOTP.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.auth.resendAuthOTP.post>[0]
            options?: Parameters<typeof client.v1.auth.resendAuthOTP.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.auth.resendAuthOTP.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ForgotHealthIdAadhaarKey() {
  return ['v1', '/v1/forgot/healthId/aadhaar', 'POST'] as const
}

export function usePostV1ForgotHealthIdAadhaar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[0]
      options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ForgotHealthIdAadhaarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[0]
        options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[0]
            options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.forgot.healthId.aadhaar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ForgotHealthIdAadhaarGenerateOtpKey() {
  return ['v1', '/v1/forgot/healthId/aadhaar/generateOtp', 'POST'] as const
}

export function usePostV1ForgotHealthIdAadhaarGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ForgotHealthIdAadhaarGenerateOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[0]
        options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[0]
            options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.forgot.healthId.aadhaar.generateOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ForgotHealthIdMobileKey() {
  return ['v1', '/v1/forgot/healthId/mobile', 'POST'] as const
}

export function usePostV1ForgotHealthIdMobile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.forgot.healthId.mobile.post>[0]
      options?: Parameters<typeof client.v1.forgot.healthId.mobile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ForgotHealthIdMobileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.forgot.healthId.mobile.post>[0]
        options?: Parameters<typeof client.v1.forgot.healthId.mobile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.forgot.healthId.mobile.post>[0]
            options?: Parameters<typeof client.v1.forgot.healthId.mobile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.forgot.healthId.mobile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ForgotHealthIdMobileGenerateOtpKey() {
  return ['v1', '/v1/forgot/healthId/mobile/generateOtp', 'POST'] as const
}

export function usePostV1ForgotHealthIdMobileGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.generateOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ForgotHealthIdMobileGenerateOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.generateOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[0]
        options?: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[0]
            options?: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.forgot.healthId.mobile.generateOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1HaLgdDistrictsKey(
  options: Parameters<typeof client.v1.ha.lgd.districts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ha/lgd/districts', keyArgs] as const
}

export function useGetV1HaLgdDistricts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.ha.lgd.districts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HaLgdDistrictsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.ha.lgd.districts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1HaLgdDistricts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.ha.lgd.districts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HaLgdDistrictsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.ha.lgd.districts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1HaLgdStatesKey() {
  return ['v1', '/v1/ha/lgd/states'] as const
}

export function useGetV1HaLgdStates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.ha.lgd.states.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HaLgdStatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.ha.lgd.states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1HaLgdStates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.ha.lgd.states.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HaLgdStatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.ha.lgd.states.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1HaTagsKey() {
  return ['v1', '/v1/ha/tags'] as const
}

export function useGetV1HaTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.ha.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HaTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.ha.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1HaTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.ha.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HaTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.ha.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1HaTagsKey() {
  return ['v1', '/v1/ha/tags', 'POST'] as const
}

export function usePostV1HaTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ha.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.ha.tags.post>[0]
      options?: Parameters<typeof client.v1.ha.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HaTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.ha.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.ha.tags.post>[0]
        options?: Parameters<typeof client.v1.ha.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.ha.tags.post>[0]
            options?: Parameters<typeof client.v1.ha.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ha.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1HaTagsKey() {
  return ['v1', '/v1/ha/tags', 'DELETE'] as const
}

export function useDeleteV1HaTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ha.tags.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.ha.tags.delete>[0]
      options?: Parameters<typeof client.v1.ha.tags.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1HaTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.ha.tags.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.ha.tags.delete>[0]
        options?: Parameters<typeof client.v1.ha.tags.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.ha.tags.delete>[0]
            options?: Parameters<typeof client.v1.ha.tags.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ha.tags.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HealthFacilityAuthenticateKey() {
  return ['v1', '/v1/health/facility/authenticate', 'POST'] as const
}

export function usePostV1HealthFacilityAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.authenticate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.authenticate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.health.facility.authenticate.post>[0]
      options?: Parameters<typeof client.v1.health.facility.authenticate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HealthFacilityAuthenticateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.health.facility.authenticate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.health.facility.authenticate.post>[0]
        options?: Parameters<typeof client.v1.health.facility.authenticate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.health.facility.authenticate.post>[0]
            options?: Parameters<typeof client.v1.health.facility.authenticate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.health.facility.authenticate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HealthFacilityChangePasswordKey() {
  return ['v1', '/v1/health/facility/change/password', 'POST'] as const
}

export function usePostV1HealthFacilityChangePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.change.password.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.change.password.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.health.facility.change.password.post>[0]
      options?: Parameters<typeof client.v1.health.facility.change.password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HealthFacilityChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.health.facility.change.password.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.health.facility.change.password.post>[0]
        options?: Parameters<typeof client.v1.health.facility.change.password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.health.facility.change.password.post>[0]
            options?: Parameters<typeof client.v1.health.facility.change.password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.health.facility.change.password.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HealthFacilityCreateHealthIdWithPreVerifiedKey() {
  return ['v1', '/v1/health/facility/createHealthIdWithPreVerified', 'POST'] as const
}

export function usePostV1HealthFacilityCreateHealthIdWithPreVerified<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>[0]
      options?: Parameters<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HealthFacilityCreateHealthIdWithPreVerifiedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>[0]
        options?: Parameters<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>[0]
            options?: Parameters<
              typeof client.v1.health.facility.createHealthIdWithPreVerified.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.health.facility.createHealthIdWithPreVerified.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HealthFacilityGeneratePasswordKey() {
  return ['v1', '/v1/health/facility/generate/password', 'POST'] as const
}

export function usePostV1HealthFacilityGeneratePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.generate.password.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.generate.password.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.health.facility.generate.password.post>[0]
      options?: Parameters<typeof client.v1.health.facility.generate.password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HealthFacilityGeneratePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.health.facility.generate.password.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.health.facility.generate.password.post>[0]
        options?: Parameters<typeof client.v1.health.facility.generate.password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.health.facility.generate.password.post>[0]
            options?: Parameters<typeof client.v1.health.facility.generate.password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.health.facility.generate.password.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HealthFacilityGenerateOtpKey() {
  return ['v1', '/v1/health/facility/generateOtp', 'POST'] as const
}

export function usePostV1HealthFacilityGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.generateOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.health.facility.generateOtp.post>[0]
      options: Parameters<typeof client.v1.health.facility.generateOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HealthFacilityGenerateOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.health.facility.generateOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.health.facility.generateOtp.post>[0]
        options: Parameters<typeof client.v1.health.facility.generateOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.health.facility.generateOtp.post>[0]
            options: Parameters<typeof client.v1.health.facility.generateOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.health.facility.generateOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1HealthFacilityGetSvgCardKey() {
  return ['v1', '/v1/health/facility/getSvgCard'] as const
}

export function useGetV1HealthFacilityGetSvgCard<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.health.facility.getSvgCard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HealthFacilityGetSvgCardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.health.facility.getSvgCard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1HealthFacilityGetSvgCard<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.health.facility.getSvgCard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1HealthFacilityGetSvgCardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.health.facility.getSvgCard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1HealthFacilityResetPasswordKey() {
  return ['v1', '/v1/health/facility/reset/password', 'POST'] as const
}

export function usePostV1HealthFacilityResetPassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.reset.password.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.reset.password.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.health.facility.reset.password.post>[0]
      options?: Parameters<typeof client.v1.health.facility.reset.password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HealthFacilityResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.health.facility.reset.password.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.health.facility.reset.password.post>[0]
        options?: Parameters<typeof client.v1.health.facility.reset.password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.health.facility.reset.password.post>[0]
            options?: Parameters<typeof client.v1.health.facility.reset.password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.health.facility.reset.password.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitAadhaarGenerateOtpKey() {
  return ['v1', '/v1/hid/benefit/aadhaar/generateOtp', 'POST'] as const
}

export function usePostV1HidBenefitAadhaarGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitAadhaarGenerateOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.aadhaar.generateOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitAadhaarVerifyAadharOtpKey() {
  return ['v1', '/v1/hid/benefit/aadhaar/verifyAadharOtp', 'POST'] as const
}

export function usePostV1HidBenefitAadhaarVerifyAadharOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitAadhaarVerifyAadharOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.aadhaar.verifyAadharOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitAadhaarVerifyBioKey() {
  return ['v1', '/v1/hid/benefit/aadhaar/verifyBio', 'POST'] as const
}

export function usePostV1HidBenefitAadhaarVerifyBio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitAadhaarVerifyBioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.aadhaar.verifyBio.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitCreateHealthIdDemoAuthKey() {
  return ['v1', '/v1/hid/benefit/createHealthId/demo/auth', 'POST'] as const
}

export function usePostV1HidBenefitCreateHealthIdDemoAuth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitCreateHealthIdDemoAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.createHealthId.demo.auth.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitDelinkKey() {
  return ['v1', '/v1/hid/benefit/delink', 'POST'] as const
}

export function usePostV1HidBenefitDelink<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hid.benefit.delink.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.hid.benefit.delink.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.delink.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.delink.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitDelinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.delink.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.delink.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.delink.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.delink.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.delink.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.delink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitLinkKey() {
  return ['v1', '/v1/hid/benefit/link', 'POST'] as const
}

export function usePostV1HidBenefitLink<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hid.benefit.link.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.hid.benefit.link.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.link.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.link.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.hid.benefit.link.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.link.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.link.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.link.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.link.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.link.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitMobileCreateHealthIdKey() {
  return ['v1', '/v1/hid/benefit/mobile/createHealthId', 'POST'] as const
}

export function usePostV1HidBenefitMobileCreateHealthId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.createHealthId.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.createHealthId.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitMobileCreateHealthIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.createHealthId.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.mobile.createHealthId.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitMobileGenerateOtpKey() {
  return ['v1', '/v1/hid/benefit/mobile/generateOtp', 'POST'] as const
}

export function usePostV1HidBenefitMobileGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.generateOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitMobileGenerateOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.generateOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.mobile.generateOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitNotifyBenefitKey() {
  return ['v1', '/v1/hid/benefit/notify/benefit', 'POST'] as const
}

export function usePostV1HidBenefitNotifyBenefit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.notify.benefit.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.notify.benefit.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitNotifyBenefitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.notify.benefit.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.notify.benefit.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitSearchAadhaarKey() {
  return ['v1', '/v1/hid/benefit/search/aadhaar', 'POST'] as const
}

export function usePostV1HidBenefitSearchAadhaar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.search.aadhaar.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.search.aadhaar.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitSearchAadhaarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.search.aadhaar.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.search.aadhaar.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitSearchHealthIdNumberKey() {
  return ['v1', '/v1/hid/benefit/search/healthIdNumber', 'POST'] as const
}

export function usePostV1HidBenefitSearchHealthIdNumber<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.search.healthIdNumber.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.search.healthIdNumber.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitSearchHealthIdNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.search.healthIdNumber.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.search.healthIdNumber.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitUpdateMobileKey() {
  return ['v1', '/v1/hid/benefit/update/mobile', 'POST'] as const
}

export function usePostV1HidBenefitUpdateMobile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.update.mobile.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.update.mobile.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitUpdateMobileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.update.mobile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.update.mobile.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitUpdateProfileKey() {
  return ['v1', '/v1/hid/benefit/update/profile', 'POST'] as const
}

export function usePostV1HidBenefitUpdateProfile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.update.profile.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.update.profile.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.update.profile.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.update.profile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitUpdateProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.update.profile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.update.profile.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.update.profile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.update.profile.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.update.profile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.update.profile.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1HidBenefitUpdateStatusKey() {
  return ['v1', '/v1/hid/benefit/update/status', 'POST'] as const
}

export function usePostV1HidBenefitUpdateStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.update.status.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.update.status.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.hid.benefit.update.status.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.update.status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1HidBenefitUpdateStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.hid.benefit.update.status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.hid.benefit.update.status.post>[0]
        options?: Parameters<typeof client.v1.hid.benefit.update.status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.hid.benefit.update.status.post>[0]
            options?: Parameters<typeof client.v1.hid.benefit.update.status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.hid.benefit.update.status.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpKey() {
  return ['v1', '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp', 'POST'] as const
}

export function usePostV1RegistrationAadhaarCreateHealthIdWithAadhaarOtp<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>[0]
      options?: Parameters<
        typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>[0]
        options?: Parameters<
          typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post
            >[0]
            options?: Parameters<
              typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationAadhaarCreateHealthIdWithPreVerifiedKey() {
  return ['v1', '/v1/registration/aadhaar/createHealthIdWithPreVerified', 'POST'] as const
}

export function usePostV1RegistrationAadhaarCreateHealthIdWithPreVerified<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post>[0]
      options?: Parameters<
        typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationAadhaarCreateHealthIdWithPreVerifiedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post
        >[0]
        options?: Parameters<
          typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post
            >[0]
            options?: Parameters<
              typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.registration.aadhaar.createHealthIdWithPreVerified.post(
            arg.body,
            arg.options,
          )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationAadhaarGenerateMobileOTPKey() {
  return ['v1', '/v1/registration/aadhaar/generateMobileOTP', 'POST'] as const
}

export function usePostV1RegistrationAadhaarGenerateMobileOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateMobileOTP.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateMobileOTP.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationAadhaarGenerateMobileOTPKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateMobileOTP.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[0]
        options?: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[0]
            options?: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.aadhaar.generateMobileOTP.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationAadhaarGenerateOtpKey() {
  return ['v1', '/v1/registration/aadhaar/generateOtp', 'POST'] as const
}

export function usePostV1RegistrationAadhaarGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationAadhaarGenerateOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[0]
        options?: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[0]
            options?: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.aadhaar.generateOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationAadhaarResendAadhaarOtpKey() {
  return ['v1', '/v1/registration/aadhaar/resendAadhaarOtp', 'POST'] as const
}

export function usePostV1RegistrationAadhaarResendAadhaarOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationAadhaarResendAadhaarOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[0]
        options?: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[0]
            options?: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.aadhaar.resendAadhaarOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationAadhaarSearchAadharKey() {
  return ['v1', '/v1/registration/aadhaar/search/aadhar', 'POST'] as const
}

export function usePostV1RegistrationAadhaarSearchAadhar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.search.aadhar.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.search.aadhar.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationAadhaarSearchAadharKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.aadhaar.search.aadhar.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[0]
        options?: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[0]
            options?: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.aadhaar.search.aadhar.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationAadhaarVerifyBioKey() {
  return ['v1', '/v1/registration/aadhaar/verifyBio', 'POST'] as const
}

export function usePostV1RegistrationAadhaarVerifyBio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyBio.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyBio.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationAadhaarVerifyBioKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyBio.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[0]
        options?: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[0]
            options?: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.aadhaar.verifyBio.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationAadhaarVerifyMobileOTPKey() {
  return ['v1', '/v1/registration/aadhaar/verifyMobileOTP', 'POST'] as const
}

export function usePostV1RegistrationAadhaarVerifyMobileOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationAadhaarVerifyMobileOTPKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[0]
        options?: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[0]
            options?: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.aadhaar.verifyMobileOTP.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationAadhaarVerifyOTPKey() {
  return ['v1', '/v1/registration/aadhaar/verifyOTP', 'POST'] as const
}

export function usePostV1RegistrationAadhaarVerifyOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyOTP.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyOTP.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationAadhaarVerifyOTPKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyOTP.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[0]
        options?: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[0]
            options?: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.aadhaar.verifyOTP.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationMobileCreateHealthIdKey() {
  return ['v1', '/v1/registration/mobile/createHealthId', 'POST'] as const
}

export function usePostV1RegistrationMobileCreateHealthId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.createHealthId.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.mobile.createHealthId.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[0]
      options?: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationMobileCreateHealthIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.mobile.createHealthId.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[0]
        options?: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[0]
            options?: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.mobile.createHealthId.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationMobileGenerateOtpKey() {
  return ['v1', '/v1/registration/mobile/generateOtp', 'POST'] as const
}

export function usePostV1RegistrationMobileGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.generateOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.mobile.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationMobileGenerateOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.mobile.generateOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[0]
        options?: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[0]
            options?: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.mobile.generateOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationMobileResendOtpKey() {
  return ['v1', '/v1/registration/mobile/resendOtp', 'POST'] as const
}

export function usePostV1RegistrationMobileResendOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.resendOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.mobile.resendOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationMobileResendOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.mobile.resendOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[0]
        options?: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[0]
            options?: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.mobile.resendOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationMobileVerifyOtpKey() {
  return ['v1', '/v1/registration/mobile/verifyOtp', 'POST'] as const
}

export function usePostV1RegistrationMobileVerifyOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.verifyOtp.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.mobile.verifyOtp.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationMobileVerifyOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.registration.mobile.verifyOtp.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[0]
        options?: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[0]
            options?: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registration.mobile.verifyOtp.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SearchExistsByHealthIdKey() {
  return ['v1', '/v1/search/existsByHealthId', 'POST'] as const
}

export function usePostV1SearchExistsByHealthId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.search.existsByHealthId.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.search.existsByHealthId.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.search.existsByHealthId.post>[0]
      options?: Parameters<typeof client.v1.search.existsByHealthId.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SearchExistsByHealthIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.search.existsByHealthId.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.search.existsByHealthId.post>[0]
        options?: Parameters<typeof client.v1.search.existsByHealthId.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.search.existsByHealthId.post>[0]
            options?: Parameters<typeof client.v1.search.existsByHealthId.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.search.existsByHealthId.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SearchSearchByHealthIdKey() {
  return ['v1', '/v1/search/searchByHealthId', 'POST'] as const
}

export function usePostV1SearchSearchByHealthId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.search.searchByHealthId.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.search.searchByHealthId.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.search.searchByHealthId.post>[0]
      options?: Parameters<typeof client.v1.search.searchByHealthId.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SearchSearchByHealthIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.search.searchByHealthId.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.search.searchByHealthId.post>[0]
        options?: Parameters<typeof client.v1.search.searchByHealthId.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.search.searchByHealthId.post>[0]
            options?: Parameters<typeof client.v1.search.searchByHealthId.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.search.searchByHealthId.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SearchSearchByMobileKey() {
  return ['v1', '/v1/search/searchByMobile', 'POST'] as const
}

export function usePostV1SearchSearchByMobile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.search.searchByMobile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.search.searchByMobile.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.search.searchByMobile.post>[0]
      options?: Parameters<typeof client.v1.search.searchByMobile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SearchSearchByMobileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.search.searchByMobile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.search.searchByMobile.post>[0]
        options?: Parameters<typeof client.v1.search.searchByMobile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.search.searchByMobile.post>[0]
            options?: Parameters<typeof client.v1.search.searchByMobile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.search.searchByMobile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
