import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getXAmzTargetMacieServiceAssociateMemberAccountKey() {
  return ['#X-Amz-Target=MacieService.AssociateMemberAccount'] as const
}

export function getXAmzTargetMacieServiceAssociateS3ResourcesKey() {
  return ['#X-Amz-Target=MacieService.AssociateS3Resources'] as const
}

export function getXAmzTargetMacieServiceDisassociateMemberAccountKey() {
  return ['#X-Amz-Target=MacieService.DisassociateMemberAccount'] as const
}

export function getXAmzTargetMacieServiceDisassociateS3ResourcesKey() {
  return ['#X-Amz-Target=MacieService.DisassociateS3Resources'] as const
}

export function getXAmzTargetMacieServiceListMemberAccountsKey() {
  return ['#X-Amz-Target=MacieService.ListMemberAccounts'] as const
}

export function getXAmzTargetMacieServiceListS3ResourcesKey() {
  return ['#X-Amz-Target=MacieService.ListS3Resources'] as const
}

export function getXAmzTargetMacieServiceUpdateS3ResourcesKey() {
  return ['#X-Amz-Target=MacieService.UpdateS3Resources'] as const
}

export function getPostXAmzTargetMacieServiceAssociateMemberAccountMutationKey() {
  return [
    '#X-Amz-Target=MacieService.AssociateMemberAccount',
    '/#X-Amz-Target=MacieService.AssociateMemberAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetMacieServiceAssociateMemberAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMacieServiceAssociateMemberAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MacieService.AssociateMemberAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetMacieServiceAssociateMemberAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetMacieServiceAssociateMemberAccountMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostXAmzTargetMacieServiceAssociateS3ResourcesMutationKey() {
  return [
    '#X-Amz-Target=MacieService.AssociateS3Resources',
    '/#X-Amz-Target=MacieService.AssociateS3Resources',
    'POST',
  ] as const
}

export function getPostXAmzTargetMacieServiceAssociateS3ResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMacieServiceAssociateS3ResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=MacieService.AssociateS3Resources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetMacieServiceAssociateS3Resources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetMacieServiceAssociateS3ResourcesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostXAmzTargetMacieServiceDisassociateMemberAccountMutationKey() {
  return [
    '#X-Amz-Target=MacieService.DisassociateMemberAccount',
    '/#X-Amz-Target=MacieService.DisassociateMemberAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetMacieServiceDisassociateMemberAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMacieServiceDisassociateMemberAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MacieService.DisassociateMemberAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetMacieServiceDisassociateMemberAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetMacieServiceDisassociateMemberAccountMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostXAmzTargetMacieServiceDisassociateS3ResourcesMutationKey() {
  return [
    '#X-Amz-Target=MacieService.DisassociateS3Resources',
    '/#X-Amz-Target=MacieService.DisassociateS3Resources',
    'POST',
  ] as const
}

export function getPostXAmzTargetMacieServiceDisassociateS3ResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMacieServiceDisassociateS3ResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=MacieService.DisassociateS3Resources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetMacieServiceDisassociateS3Resources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetMacieServiceDisassociateS3ResourcesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostXAmzTargetMacieServiceListMemberAccountsMutationKey() {
  return [
    '#X-Amz-Target=MacieService.ListMemberAccounts',
    '/#X-Amz-Target=MacieService.ListMemberAccounts',
    'POST',
  ] as const
}

export function getPostXAmzTargetMacieServiceListMemberAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMacieServiceListMemberAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=MacieService.ListMemberAccounts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetMacieServiceListMemberAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetMacieServiceListMemberAccountsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostXAmzTargetMacieServiceListS3ResourcesMutationKey() {
  return [
    '#X-Amz-Target=MacieService.ListS3Resources',
    '/#X-Amz-Target=MacieService.ListS3Resources',
    'POST',
  ] as const
}

export function getPostXAmzTargetMacieServiceListS3ResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMacieServiceListS3ResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=MacieService.ListS3Resources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetMacieServiceListS3Resources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetMacieServiceListS3ResourcesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostXAmzTargetMacieServiceUpdateS3ResourcesMutationKey() {
  return [
    '#X-Amz-Target=MacieService.UpdateS3Resources',
    '/#X-Amz-Target=MacieService.UpdateS3Resources',
    'POST',
  ] as const
}

export function getPostXAmzTargetMacieServiceUpdateS3ResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetMacieServiceUpdateS3ResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=MacieService.UpdateS3Resources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetMacieServiceUpdateS3Resources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetMacieServiceUpdateS3ResourcesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
